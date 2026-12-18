// Copyright 2026 The OpenTrusty Authors
// SPDX-License-Identifier: Apache-2.0

// Adjacent text identifies the product or workspace.
export function IdsMark({ size = 28 }: { size?: number }) {
  return (
    <img src="/ids.svg" alt="" width={size} height={size} className="shrink-0" />
  );
}
