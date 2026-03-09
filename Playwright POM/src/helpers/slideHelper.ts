import { Page, Locator } from '@playwright/test';

export async function moveSliderToRange(
    page: Page,
    slider: Locator,
    leftHandle: Locator,
    rightHandle: Locator,
    minValue: number,
    maxValue: number
) {

    const sliderBox = await slider.boundingBox();

    if (!sliderBox) {
        throw new Error('Slider not found or not visible');
    }

    const sliderWidth = sliderBox.width;

    const MIN = 0;
    const MAX = 500;

    async function moveHandle(handle: Locator, targetValue: number) {

        const handleBox = await handle.boundingBox();

        if (!handleBox) {
            throw new Error('Handle not visible');
        }

        const currentX = handleBox.x - sliderBox.x;
        const currentPercent = currentX / sliderWidth;

        const targetPercent = (targetValue - MIN) / (MAX - MIN);

        const deltaPixels = sliderWidth * (targetPercent - currentPercent);

        const centerX = handleBox.x + handleBox.width / 2;
        const centerY = handleBox.y + handleBox.height / 2;

        await page.mouse.move(centerX, centerY);
        await page.mouse.down();

        await page.mouse.move(centerX + deltaPixels, centerY, {
            steps: 20
        });

        await page.mouse.up();
    }

    await moveHandle(leftHandle, minValue);
    await moveHandle(rightHandle, maxValue);
}