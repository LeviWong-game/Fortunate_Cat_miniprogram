# Fortunate Cat Miniprogram

`fortunate_miniprogram` is a native WeChat Mini Program MVP scaffold for **雨林猫运·情绪茶语**.

The framework is based on:

- `雨林猫运_情绪茶语_C端应用优化方案_V2.1_AI战略增强版_最终.docx`
- Visual templates `猫运1.png` to `猫运5.png`

## MVP Positioning

This mini program is designed as a lightweight emotional companion and tea ordering flow:

1. User enters through "今日猫运".
2. User completes a short mood and preference test.
3. The app generates a cat/dog spirit match, emotional keyword, drink recommendation, and share-card concept.
4. User can continue to menu/order, pet archive, or membership page.

## Current Scope

This repository contains the first implementation framework:

- Native WeChat Mini Program structure.
- Six core pages: home, test, result, menu, pet, profile.
- Local mock services for mood questions, drink recommendations, pet IP data, and asset references.
- Development preparation checklist in `docs/pre_development_assets.md`.
- Product strategy summary in `docs/product_framework.md`.
- Reference template images in `assets/mockups/`.

## Open In WeChat DevTools

1. Open WeChat DevTools.
2. Import this folder as a Mini Program project.
3. Use test AppID or your real AppID.
4. Compile from `pages/home/index`.

## Next Development Priorities

1. Replace mock data with real menu, pet archive, and store data.
2. Connect login, profile consent, and privacy policy.
3. Add real ordering and payment flow.
4. Build AI gateway and content safety rules.
5. Generate share cards from approved visual templates.

