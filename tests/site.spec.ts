import { checkStaticSite } from '@brainage04/web-ui-checks/static-site';
import { expect, test } from '@playwright/test';

test('the keyboard reaches an operable button that announces the result', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('group', { name: 'Install and run commands' })).toContainText(
    'PUBLIC_BASE_PATH=/YourRepoName npm run build',
  );
  const actions = page.getByRole('group', { name: 'Template actions' });
  await actions.getByRole('link', { name: 'View features' }).click();
  await expect(page.locator('#features')).toBeInViewport();
  const button = page.getByRole('button', { name: 'Update status' });
  await expect(button).toBeEnabled();
  await button.press('Enter');
  await expect(page.getByRole('status', { name: 'Template script' })).toHaveText(/^Template script wired at .+\.$/);
  await expect(button).toBeFocused();
});

test.describe('without client scripts', () => {
  test.use({ javaScriptEnabled: false });

  test('section links still work but the unwired action cannot be activated', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Start here' }).click();
    await expect(page.locator('#quick-start')).toBeInViewport();
    await expect(page.getByRole('button', { name: 'Update status' })).toBeDisabled();
  });
});

checkStaticSite({
  interactions: {
    // The new status takes the place of the text that was there.
    '/': [
      { selector: '#status-button', action: 'click', expectedChanges: ['.status-message > p', '.status-message code'] },
    ],
  },
});
