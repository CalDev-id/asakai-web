# Asakai Merch catalogue
The catalogue uses app/merch/catalog-data.mjs, committed in the frontend repository. It is static and needs a normal Vercel deployment to update. It has no admin panel or automatic stock syncing.
Only add a real, confirmed product with authorized product photos and verified price, material, sizes and availability. Do not add examples or invented stock to production.
Put product images inside public/merch/products/, using public paths such as /merch/products/name.webp.
Entry fields: slug (unique lowercase hyphenated), name, category, integer price in IDR, images array, sizes array, availability (ready, preorder, soldout), descriptionId, descriptionEn, optional material, fit, sizeGuide, status published. Unpublished or incomplete entries are excluded by validation.
There is no purchase, order, checkout, inventory decrement, payment, or shipping calculation. No product should be represented as ready or available unless confirmed by the business owner.
Before release: check image rights and accurate stock, price and size chart; run npm run check; deploy through the normal release process.
