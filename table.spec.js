const { test, expect } = require('@playwright/test');

test('Hide rows with no max and min values', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/bankingdomain/index.html');
  await page.waitForTimeout(3000)

  // Hide rows where both MAX and MIN columns contain "—"
  await page.locator('tr.data-row').evaluateAll(rows => {
    rows.forEach(row => {
      const cells = row.querySelectorAll('td');

      // 5th column = MAX, 6th column = MIN
      const maxValue = cells[4].textContent.trim();
      const minValue = cells[5].textContent.trim();

      if (maxValue === '—' && minValue === '—') {
        row.style.display = 'none';
      }
    });
  });

  // Verify at least one row is hidden
  await expect(page.locator('tr.data-row').first()).toBeHidden();
  await page.waitForTimeout(5000)
});