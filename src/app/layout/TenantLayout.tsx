// Copyright 2026 The OpenTrusty Authors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { Outlet, Link, useLocation, useParams, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { IdsMark } from "@/components/IdsMark";

export default function TenantLayout() {
    const { user, tenantName, logout, isPlatformAdmin, isLoading } = useAuth();
    const { tenantId } = useParams<{ tenantId: string }>();
    const location = useLocation();

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    // Access Guard: Platform Admins should not access tenant-scoped UI
    // Note: If a user has BOTH platform and tenant roles, they might still want to see this,
    // but the current requirement says "Disable/Remove tenant-scoped navigation and routes for Platform Admins".
    if (isPlatformAdmin) {
        console.warn("Platform Admin attempted to access tenant-scoped UI. Redirecting...");
        return <Navigate to="/platform/overview" replace />;
    }

    const isActive = (path: string) => location.pathname.startsWith(path);

    return (
        <div className="min-h-dvh flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full shrink-0 bg-gray-900 text-white md:w-64">
                <div className="p-4">
                    <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white">
                            <IdsMark />
                        </span>
                        Tenant Admin
                    </h1>
                    <p className="ml-10 mt-1 break-words text-xs text-gray-400 uppercase tracking-wider">{tenantName || 'Workspace'}</p>
                </div>

                <nav className="grid grid-cols-2 pb-2 text-sm sm:grid-cols-3 md:mt-8 md:block md:text-base">
                    <Link
                        to={`/tenant/${tenantId || ''}/overview`}
                        className={`block px-4 py-2 hover:bg-gray-800 ${isActive('/tenant/overview') ? 'bg-gray-800 text-white' : 'text-gray-300'}`}
                    >
                        Overview
                    </Link>
                    <Link
                        to={`/tenant/${tenantId || ''}/users`}
                        className={`block px-4 py-2 hover:bg-gray-800 ${isActive('/tenant/users') ? 'bg-gray-800 text-white' : 'text-gray-300'}`}
                    >
                        Users
                    </Link>
                    <Link
                        to={`/tenant/${tenantId || ''}/clients`}
                        className={`block px-4 py-2 hover:bg-gray-800 ${isActive('/tenant/clients') ? 'bg-gray-800 text-white' : 'text-gray-300'}`}
                    >
                        OAuth Clients
                    </Link>
                    <div className="hidden pt-4 pb-2 md:block">
                        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Monitoring
                        </p>
                    </div>
                    <Link
                        to={`/tenant/${tenantId || ''}/audit`}
                        className={`block px-4 py-2 hover:bg-gray-800 ${isActive('/tenant/audit') ? 'bg-gray-800 text-white' : 'text-gray-300'}`}
                    >
                        Audit Logs
                    </Link>
                    <Link
                        to={`/tenant/${tenantId || ''}/branding`}
                        className={`block px-4 py-2 hover:bg-gray-800 ${isActive('/tenant/branding') ? 'bg-gray-800 text-white' : 'text-gray-300'}`}
                    >
                        Branding
                    </Link>
                </nav>
            </aside>

            {/* Main content */}
            <div className="min-w-0 flex-1 flex flex-col">
                {/* Top bar */}
                <header className="bg-white border-b px-4 sm:px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
                    <h2 className="text-lg font-semibold">{tenantName} Control Plane</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-sm">{user?.email}</span>
                        <button
                            onClick={() => logout()}
                            className="text-sm text-blue-600 hover:underline"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-x-auto p-4 sm:p-6 bg-gray-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
