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

import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.route('**/api/v1/auth/me', route => route.fulfill({ status: 401 }));
});

test('login page uses the local IDS mark and favicon', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveTitle(/OpenTrusty IDS/);
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/ids.svg');
    const mark = page.getByRole('heading', { name: 'OpenTrusty IDS' }).locator('img');
    await expect(mark).toHaveAttribute('src', '/ids.svg');
    await expect(mark).toBeVisible();
    await expect.poll(() => mark.evaluate(img => img instanceof HTMLImageElement && img.naturalWidth > 0)).toBe(true);
});

test('login page elements present', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('IDS mark and platform navigation fit a narrow screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route('**/api/v1/auth/me', route => route.fulfill({ json: {
        user: { user_id: 'admin', email: 'operator@example.com' },
        role_assignments: [{ scope: 'platform', role_name: 'platform_admin' }],
    } }));
    await page.route('**/api/v1/tenants', route => route.fulfill({ json: [] }));
    await page.goto('/platform/tenants');

    const mark = page.getByRole('heading', { name: 'OpenTrusty Platform' }).locator('img');
    await expect(mark).toHaveAttribute('src', '/ids.svg');
    await expect(mark).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('link', { name: 'System Settings' })).toBeInViewport({ ratio: 1 });
});
