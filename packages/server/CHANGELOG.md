# skullmaster

## 0.4.0-rc.3

### Patch Changes

- f37e125: Preserve iframes, picture elements, video, and audio in generated skeletons instead of dropping them. Iframes become inert placeholders, picture keeps its wrapper with a skeletonized inner image, and media elements stay in place without loading their source media.
- e9381c8: Fix the skeleton generation response to return `{ success: true }` and use the named `@babel/generator` export for reliable JSX generation.

## 0.4.0-rc.2

### Patch Changes

- 7b21e78: Fix `skullmaster` failing with `Cannot find package '@skullmaster/excarnate'` by building `@skullmaster/excarnate` before bundling it into the server publish, and include the built `dist` output in the published `@skullmaster/excarnate` package.

## 0.4.0-rc.1

### Minor Changes

- 221012a: Compress cached skeleton HTML with Brotli + base64url and remove the derived `hash` field from `cache.json`.
- 64372c3: Add the `skullmaster generate` command to rebuild skeletons from `cache.json`, move `DefaultBone` outside the generated skeletons directory, automatically add the generated skeletons directory to `.gitignore`, and fix cache persistence races.

## 0.3.1-rc.0

### Patch Changes

- 2c56f29: enter rc for version 1

## 0.3.0

### Minor Changes

- 5a76b12: enter beta tagged release
- 52390f6: Add support for preact with @skullmaster/preact

## 0.3.0-beta.1

### Minor Changes

- 52390f6: Add support for preact with @skullmaster/preact

## 0.3.0-beta.0

### Minor Changes

- 5a76b12: enter beta tagged release

## 0.2.0

### Minor Changes

- 70ae376: **Description:** Minor release focused on improving generated skeleton fidelity and fixing classname parsing edge cases.

  - Removed text obfuscation and replaced incoming text with the Unicode full block character (`U+2588`) for more consistent text placeholders.
  - Sanitized generated class names by escaping invalid escape sequences to prevent JavaScript parsing errors, particularly when working with PandaCSS.

- f830a13: - Skeleton form fields (inputs, selects, textareas) are now suppressed from browser autofill and password managers.

  - Skeleton images are now generated with an empty `alt` attribute so placeholders are treated as decorative by assistive technology.

  - Skeleton placeholder colors now have better contrast in light and dark mode.
  - Removed the forced border-radius on skeleton blocks and the `--skeleton-radius` CSS variable.

  Added a Next.js + Tailwind CSS example app.

- 1db051e: Minor Changes

  - Skeleton elements are now scored on visual significance and tagged with `data-visual-significance`; elements with no visual presence are flagged with `data-depth="-1"`.
  - Elements rendered with square corners (zero border radius) are now flagged so the skeleton layer can round them.

  - Skeletons now apply the new `--skeleton-border-radius` token to elements that render with sharp corners.
  - Removed the semi-transparent background overlay that previously showed through around text placeholders.
  - Added the `--skeleton-border-radius` CSS variable.

- 61c14d0: This release focuses on improving customization, generated output quality, developer experience, and documentation. It also includes several fixes to React generation and theme styling.

  - Added support for the `data-skip-skull` attribute to exclude specific elements from skeleton generation.
  - Added default CSS styling for interactive input components in generated skeletons.
  - React components now accept a configurable `port` prop, allowing the development server port to be customized.
  - Generated React skeleton files now automatically include the required style imports.
  - Updated the documentation with new guides and improvements.
  - Updated the documentation file paths for improved project structure.
  - Upgraded the project to **pnpm 11**.
  - Added an image testing section to improve visual validation of generated skeletons.
  - Fixed React image skeleton generation by no longer automatically adding `width` and `height` props to `<img>` elements.
  - Fixed an issue where `toPascalCase` received an incorrect file path in Excarnate.
  - Improved dark theme colors for better visual consistency.
  - Reduced light mode contrast to improve skeleton appearance.

- e2e497e: - This release introduces new APIs for fine tuning generated skeletons, improves the generated output, and adds several quality of life improvements for the development workflow.

  - Added `markAsSkull` support to generated files, making it easier to annotate elements for skeleton generation.

  - Added `tweakForSkull` support to generated files, allowing generated skeleton output to be customized programmatically.

  - Added the `excarnate-client` package and integrated it with the browser tooling.

  - Added a `reset` command to restore the project to its initial generated state.

  - Skeleton components can now receive and forward component props.

  - Added autocomplete support for the skeleton name field.

  - Added utilities for marking skeletons and tweaking generated output.

  - Improved generated placeholder images by introducing an intermediate color for smoother visual appearance.

  - Fixed an issue where the download highlight did not initialize correctly when the selected content was displayed over a modal.

  - Removed redundant packages to reduce project overhead.

  - Regenerated bundled skeletons to reflect the latest generation improvements.

- 3283809: Remove NPM_TOKEN for publishing and use trusted publishing

### Patch Changes

- e25ffa6: gradient colors for dark theme tokens
- 45a516b: test excarnate-client deployment
- 9c00452: test npm trusted publishing
- dd50246: Test trusted publishing
- 4fdce7d: Auto import styles to the registry file, and lighten the light theme color tokens
- 9b485ec: - Improved the visual consistency of generated skeletons with a more balanced depth system, refined component styling, and a new default loading animation.
  - Changed depth assignment from incrementing values to a cyclic pattern across four depth levels, resulting in a more consistent visual hierarchy regardless of DOM depth.
  - Added a subtle border radius to generated skeleton components to better match the appearance of modern UI elements.
  - Replaced the pulse animation with a transform based swish animation, providing a smoother and more natural loading effect.

## 0.2.0-next.8

### Minor Changes

- 1db051e: Minor Changes

  - Skeleton elements are now scored on visual significance and tagged with `data-visual-significance`; elements with no visual presence are flagged with `data-depth="-1"`.
  - Elements rendered with square corners (zero border radius) are now flagged so the skeleton layer can round them.

  - Skeletons now apply the new `--skeleton-border-radius` token to elements that render with sharp corners.
  - Removed the semi-transparent background overlay that previously showed through around text placeholders.
  - Added the `--skeleton-border-radius` CSS variable.

## 0.2.0-next.7

### Minor Changes

- f830a13: - Skeleton form fields (inputs, selects, textareas) are now suppressed from browser autofill and password managers.

  - Skeleton images are now generated with an empty `alt` attribute so placeholders are treated as decorative by assistive technology.

  - Skeleton placeholder colors now have better contrast in light and dark mode.
  - Removed the forced border-radius on skeleton blocks and the `--skeleton-radius` CSS variable.

  Added a Next.js + Tailwind CSS example app.

## 0.2.0-next.6

### Patch Changes

- 45a516b: test excarnate-client deployment

## 0.2.0-next.5

### Minor Changes

- e2e497e: - This release introduces new APIs for fine tuning generated skeletons, improves the generated output, and adds several quality of life improvements for the development workflow.

  - Added `markAsSkull` support to generated files, making it easier to annotate elements for skeleton generation.

  - Added `tweakForSkull` support to generated files, allowing generated skeleton output to be customized programmatically.

  - Added the `excarnate-client` package and integrated it with the browser tooling.

  - Added a `reset` command to restore the project to its initial generated state.

  - Skeleton components can now receive and forward component props.

  - Added autocomplete support for the skeleton name field.

  - Added utilities for marking skeletons and tweaking generated output.

  - Improved generated placeholder images by introducing an intermediate color for smoother visual appearance.

  - Fixed an issue where the download highlight did not initialize correctly when the selected content was displayed over a modal.

  - Removed redundant packages to reduce project overhead.

  - Regenerated bundled skeletons to reflect the latest generation improvements.

## 0.2.0-next.4

### Patch Changes

- 9c00452: test npm trusted publishing

## 0.2.0-next.3

### Minor Changes

- 3283809: Remove NPM_TOKEN for publishing and use trusted publishing

### Patch Changes

- dd50246: Test trusted publishing
- 9b485ec: - Improved the visual consistency of generated skeletons with a more balanced depth system, refined component styling, and a new default loading animation.
  - Changed depth assignment from incrementing values to a cyclic pattern across four depth levels, resulting in a more consistent visual hierarchy regardless of DOM depth.
  - Added a subtle border radius to generated skeleton components to better match the appearance of modern UI elements.
  - Replaced the pulse animation with a transform based swish animation, providing a smoother and more natural loading effect.

## 0.2.0-next.2

### Minor Changes

- 61c14d0: This release focuses on improving customization, generated output quality, developer experience, and documentation. It also includes several fixes to React generation and theme styling.
  - Added support for the `data-skip-skull` attribute to exclude specific elements from skeleton generation.
  - Added default CSS styling for interactive input components in generated skeletons.
  - React components now accept a configurable `port` prop, allowing the development server port to be customized.
  - Generated React skeleton files now automatically include the required style imports.
  - Updated the documentation with new guides and improvements.
  - Updated the documentation file paths for improved project structure.
  - Upgraded the project to **pnpm 11**.
  - Added an image testing section to improve visual validation of generated skeletons.
  - Fixed React image skeleton generation by no longer automatically adding `width` and `height` props to `<img>` elements.
  - Fixed an issue where `toPascalCase` received an incorrect file path in Excarnate.
  - Improved dark theme colors for better visual consistency.
  - Reduced light mode contrast to improve skeleton appearance.

### Patch Changes

- e25ffa6: gradient colors for dark theme tokens
- 4fdce7d: Auto import styles to the registry file, and lighten the light theme color tokens

## 0.2.0-next.1

### Minor Changes

- 70ae376: **Description:** Minor release focused on improving generated skeleton fidelity and fixing classname parsing edge cases.
  - Removed text obfuscation and replaced incoming text with the Unicode full block character (`U+2588`) for more consistent text placeholders.
  - Sanitized generated class names by escaping invalid escape sequences to prevent JavaScript parsing errors, particularly when working with PandaCSS.

## 0.1.4-next.0

### Patch Changes

- 9c553a5: made excarnate package baked into server

## 0.1.3

### Patch Changes

- 069dbbc: Build the server package before publish so the deployed package includes the dist output.

## 0.1.2

### Patch Changes

- 37b4fd4: Remove the shared dependency package and bake it to the prod package
- Updated dependencies [37b4fd4]
  - @skullmaster/excarnate@0.1.2

## 0.1.1

### Patch Changes

- 28aa74f: Minor release focused on improving the developer experience, introducing browser extension support, simplifying project setup, and enhancing the quality of generated skeletons.

  - Initialized the WXT project for browser extension support.
  - Added animation styles for skeletons with refined motion while removing unnecessary animations.
  - Improved generated HTML structure and overall consistency.
  - Enhanced text and image transformations for more accurate skeleton generation.
  - Added React CSS imports for easier integration.
  - Split CSS into multiple files for improved maintainability.
  - Added a Vite + React example project to help you get started.
  - Removed the initialization step. Project structure is now generated automatically when running the development server.
  - Added a Hero skeleton component.
  - Added a download button to the browser extension control panel.
  - Fixed duplicate image generation during skeleton creation.
  - Simplified the demo application build workflow.

- Updated dependencies [28aa74f]
  - @skullmaster/excarnate@0.1.1
  - @skullmaster/shared@0.2.1

## 0.1.0

### Minor Changes

- 7116287: Initial test release

### Patch Changes

- Updated dependencies [7116287]
  - @skullmaster/excarnate@0.1.0
