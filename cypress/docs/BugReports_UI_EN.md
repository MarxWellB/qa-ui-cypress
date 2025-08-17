# Bug Reports (Sample)

## BUG-001
**Title**: Error banner not announced for screen readers
**Area**: Login
**Severity**: Medium (Accessibility)
**Steps**:
1) Go to /
2) Enter invalid password
3) Submit
**Expected**: Error element uses ARIA role/attributes for SR announcement
**Actual**: No accessible role; screen reader does not announce
**Evidence**: screenshot: docs/evidence/bug-001.png

## BUG-002
**Title**: Cart badge not reset after logout
**Area**: Cart / Session
**Severity**: Low
**Steps**:
1) Login; add item (badge=1)
2) Logout; login again
**Expected**: Badge reset to 0
**Actual**: Badge shows stale count
**Evidence**: (hypothetical) screenshot
