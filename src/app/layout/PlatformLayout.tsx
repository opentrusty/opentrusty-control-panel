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

import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { IdsMark } from "@/components/IdsMark";

export default function PlatformLayout() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-dvh flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full shrink-0 bg-gray-900 text-white md:w-64">
                <div className="p-4">
                    <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white">
                            <IdsMark />
                        </span>
                        OpenTrusty Platform
                    </h1>
                </div>

                <nav className="grid grid-cols-2 pb-2 text-sm sm:grid-cols-4 md:mt-8 md:block md:text-base">
                    <Link
                        to="/platform/admins"
                        className="block px-4 py-2 hover:bg-gray-800"
                    >
                        Platform Admins
                    </Link>
                    <Link
                        to="/platform/tenants"
                        className="block px-4 py-2 hover:bg-gray-800"
                    >
                        Tenants
                    </Link>
                    <Link
                        to="/platform/audit"
                        className="block px-4 py-2 hover:bg-gray-800"
                    >
                        Audit Logs
                    </Link>
                    <Link
                        to="/platform/settings"
                        className="block px-4 py-2 hover:bg-gray-800"
                    >
                        System Settings
                    </Link>
                </nav>
            </aside>

            {/* Main content */}
            <div className="min-w-0 flex-1 flex flex-col">
                {/* Top bar */}
                <header className="bg-white border-b px-4 sm:px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
                    <h2 className="text-lg font-semibold">Platform Administration</h2>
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
