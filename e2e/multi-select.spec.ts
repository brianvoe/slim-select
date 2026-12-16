import { test, expect } from '@playwright/test'
import { content, getSelected, gotoFixture, main, openContent, openSelect, option } from './helpers'

test.describe('multi select', () => {
  test.beforeEach(async ({ page }) => {
    await gotoFixture(page)
  })

  test('selects multiple values with modifier clicks', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Red').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Blue').click({ modifiers: ['ControlOrMeta'] })

    expect(await getSelected(page, 'multi')).toEqual(expect.arrayContaining(['red', 'blue']))
    await expect(main(page, 'multi').locator('.ss-value')).toHaveCount(2)
  })

  test('keepOrder orders getSelected but native submission stays in option order', async ({ page }) => {
    const [selected, submitted] = await page.evaluate(() => {
      const form = document.createElement('form')
      form.innerHTML = '<select name="items" multiple><option>A</option><option>B</option><option>C</option></select>'
      document.body.append(form)
      const slim = new (window as any).SlimSelect({
        select: form.querySelector('select')!,
        settings: { keepOrder: true }
      })
      slim.setSelected(['C', 'A', 'B'])
      return [slim.getSelected(), new FormData(form).getAll('items')]
    })
    expect(selected).toEqual(['C', 'A', 'B'])
    expect(submitted).toEqual(['A', 'B', 'C'])
  })

  test('stays open when closeOnSelect is false', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Green').click()
    await expect(openContent(page, 'multi')).toBeVisible()
  })

  test('toggles option off with modifier click', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Yellow').click({ modifiers: ['ControlOrMeta'] })
    expect(await getSelected(page, 'multi')).toContain('yellow')

    await option(page, 'multi', 'Yellow').click({ modifiers: ['ControlOrMeta'] })
    expect(await getSelected(page, 'multi')).not.toContain('yellow')
  })

  test('syncs multiple native selected options', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Red').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Green').click({ modifiers: ['ControlOrMeta'] })

    const selectedValues = await page.evaluate(() => {
      const select = (window as any).e2e.selects.multi as HTMLSelectElement
      return Array.from(select.selectedOptions).map((o) => o.value)
    })
    expect(selectedValues).toEqual(expect.arrayContaining(['red', 'green']))
  })

  test('ArrowLeft on empty search highlights last selected value', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Red').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Green').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Blue').click({ modifiers: ['ControlOrMeta'] })

    await content(page, 'multi').locator('.ss-search input').fill('')
    await content(page, 'multi').locator('.ss-search input').focus()
    await page.keyboard.press('ArrowLeft')

    await expect(main(page, 'multi').locator('.ss-value.ss-highlighted .ss-value-text')).toHaveText('Blue')
  })

  test('Backspace on an empty search highlights before removing', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Red').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Green').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Blue').click({ modifiers: ['ControlOrMeta'] })

    await content(page, 'multi').locator('.ss-search input').fill('')
    await content(page, 'multi').locator('.ss-search input').focus()
    await page.keyboard.press('Backspace')

    expect(await getSelected(page, 'multi')).toEqual(['red', 'green', 'blue'])
    await expect(main(page, 'multi').locator('.ss-value.ss-highlighted .ss-value-text')).toHaveText('Blue')

    await page.keyboard.press('Backspace')

    expect(await getSelected(page, 'multi')).toEqual(['red', 'green'])
    await expect(main(page, 'multi').locator('.ss-value.ss-highlighted .ss-value-text')).toHaveText('Green')
  })

  test('Backspace removes highlighted selected value', async ({ page }) => {
    await openSelect(page, 'multi')
    await option(page, 'multi', 'Red').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Green').click({ modifiers: ['ControlOrMeta'] })
    await option(page, 'multi', 'Blue').click({ modifiers: ['ControlOrMeta'] })

    await content(page, 'multi').locator('.ss-search input').fill('')
    await content(page, 'multi').locator('.ss-search input').focus()
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Backspace')

    expect(await getSelected(page, 'multi')).toEqual(['red', 'green'])
    await expect(main(page, 'multi').locator('.ss-value.ss-highlighted .ss-value-text')).toHaveText('Green')
  })
})
