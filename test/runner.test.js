/*
 * Copyright 2025 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

import assert from 'node:assert/strict';
import { isFiddleTest } from '../src/test/parser.js';
import { rewriteTest } from '../src/test/runner.js';

describe('Fiddle header assertions', () => {
  it('preserves colon-space in a header value', () => {
    const match = isFiddleTest('clientFetch.resp includes "x-message: status: ready"');
    assert.equal(
      rewriteTest(match),
      "<% assertEquals(response.headers.get('x-message'), 'status: ready', 'Unexpected response header: x-message') %>",
    );
  });

  it('preserves colon-space in a header pattern and rewrites the trailing newline', () => {
    const match = isFiddleTest('clientFetch.resp matches /x-message: status: .*ready\\n/');
    assert.equal(
      rewriteTest(match),
      "<% assertMatch(response.headers.get('x-message'), /status: .*ready$/, 'Unexpected pattern for response header: x-message') %>",
    );
  });
});
