# VerifyScript contracts

This branch adds [VerifyScript](https://verifyscript.org) contracts to OpenLayers.

```sh
npm run verify
```

The check verifies 406 functions with no diagnostics. It takes several minutes.

The contracts cover:

- extents: size, corners, center, margin, containment, intersection and the viewport of a rotated map
- math on numbers and angles: `clamp`, `modulo`, `wrap`, `lerp`, `toFixed`, distances and conversions between degrees and radians
- easing functions, and constraints for the rotation of the view
- the direction and area of a linear ring in flat coordinates, and snapping to a tolerance
- tile ranges, tile coordinate keys, tile sizes, and the depth of a tile when it is drawn
- the number formats of XML schemas, and texts in KML and GLSL
- getters and setters of views, layers, sources, styles, geometries and tiles

Notes:

- `{int}` in a JSDoc type is a number that VerifyScript treats as a safe integer. `types/verifyscript.d.ts` declares it as `number`.
- A `@requires` clause that names an unusual limit marks input for which the code does not keep its promise.
- A few small rewrites keep the behavior and use forms that VerifyScript reads. Fields that were declared without a value are set to `undefined`, and names that hide a global name such as `Map` are changed.
