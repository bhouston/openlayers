# VerifyScript contracts

This branch adds [VerifyScript](https://verifyscript.org) contracts to OpenLayers.

```sh
npx verifyscript@0.0.22 check --isolated \
  src/ol/DataTile.js \
  src/ol/Feature.js \
  src/ol/Image.js \
  src/ol/ImageCanvas.js \
  src/ol/ImageTile.js \
  src/ol/Kinetic.js \
  src/ol/Map.js \
  src/ol/MapBrowserEventHandler.js \
  src/ol/Object.js \
  src/ol/Observable.js \
  src/ol/Overlay.js \
  src/ol/Tile.js \
  src/ol/TileQueue.js \
  src/ol/TileRange.js \
  src/ol/VectorTile.js \
  src/ol/View.js \
  src/ol/array.js \
  src/ol/asserts.js \
  src/ol/color.js \
  src/ol/control/Attribution.js \
  src/ol/control/Control.js \
  src/ol/control/MousePosition.js \
  src/ol/control/OverviewMap.js \
  src/ol/coordinate.js \
  src/ol/easing.js \
  src/ol/expr/expression.js \
  src/ol/expr/gpu.js \
  src/ol/extent.js \
  src/ol/format/JSONFeature.js \
  src/ol/format/KML.js \
  src/ol/format/MVT.js \
  src/ol/format/TextFeature.js \
  src/ol/format/WFS.js \
  src/ol/format/WKB.js \
  src/ol/format/WKT.js \
  src/ol/format/XMLFeature.js \
  src/ol/format/filter/Filter.js \
  src/ol/format/xsd.js \
  src/ol/functions.js \
  src/ol/geom/Circle.js \
  src/ol/geom/GeometryCollection.js \
  src/ol/geom/LineString.js \
  src/ol/geom/LinearRing.js \
  src/ol/geom/MultiLineString.js \
  src/ol/geom/MultiPoint.js \
  src/ol/geom/MultiPolygon.js \
  src/ol/geom/Point.js \
  src/ol/geom/Polygon.js \
  src/ol/geom/SimpleGeometry.js \
  src/ol/geom/flat/area.js \
  src/ol/geom/flat/orient.js \
  src/ol/geom/flat/simplify.js \
  src/ol/interaction/DblClickDragZoom.js \
  src/ol/interaction/Draw.js \
  src/ol/interaction/Extent.js \
  src/ol/interaction/Interaction.js \
  src/ol/interaction/Link.js \
  src/ol/interaction/MouseWheelZoom.js \
  src/ol/interaction/Pointer.js \
  src/ol/interaction/Select.js \
  src/ol/interaction/Translate.js \
  src/ol/layer/Base.js \
  src/ol/layer/BaseTile.js \
  src/ol/layer/BaseVector.js \
  src/ol/layer/Graticule.js \
  src/ol/layer/Group.js \
  src/ol/layer/Layer.js \
  src/ol/layer/VectorImage.js \
  src/ol/layer/VectorTile.js \
  src/ol/math.js \
  src/ol/proj/Projection.js \
  src/ol/proj/utm.js \
  src/ol/render/Feature.js \
  src/ol/render/canvas.js \
  src/ol/render/canvas/Executor.js \
  src/ol/render/canvas/ZIndexContext.js \
  src/ol/render/webgl/MixedGeometryBatch.js \
  src/ol/render/webgl/ShaderBuilder.js \
  src/ol/render/webgl/encodeUtil.js \
  src/ol/render/webgl/float64Util.js \
  src/ol/render/webgl/style.js \
  src/ol/renderer/Layer.js \
  src/ol/renderer/Map.js \
  src/ol/renderer/canvas/TileLayer.js \
  src/ol/renderer/vector.js \
  src/ol/renderer/webgl/PointsLayer.js \
  src/ol/renderer/webgl/TileLayerBase.js \
  src/ol/reproj/DataTile.js \
  src/ol/reproj/Image.js \
  src/ol/reproj/Tile.js \
  src/ol/rotationconstraint.js \
  src/ol/size.js \
  src/ol/source/BingMaps.js \
  src/ol/source/Cluster.js \
  src/ol/source/GeoTIFF.js \
  src/ol/source/GeoZarr.js \
  src/ol/source/Google.js \
  src/ol/source/Image.js \
  src/ol/source/ImageArcGISRest.js \
  src/ol/source/ImageStatic.js \
  src/ol/source/ImageWMS.js \
  src/ol/source/OGCMap.js \
  src/ol/source/SentinelHub.js \
  src/ol/source/Source.js \
  src/ol/source/Tile.js \
  src/ol/source/TileArcGISRest.js \
  src/ol/source/TileImage.js \
  src/ol/source/TileJSON.js \
  src/ol/source/TileWMS.js \
  src/ol/source/UTFGrid.js \
  src/ol/source/UrlTile.js \
  src/ol/source/Vector.js \
  src/ol/source/VectorTile.js \
  src/ol/source/XYZ.js \
  src/ol/string.js \
  src/ol/structs/LRUCache.js \
  src/ol/structs/PriorityQueue.js \
  src/ol/style/Fill.js \
  src/ol/style/Icon.js \
  src/ol/style/IconImage.js \
  src/ol/style/IconImageCache.js \
  src/ol/style/Image.js \
  src/ol/style/RegularShape.js \
  src/ol/style/Stroke.js \
  src/ol/style/Style.js \
  src/ol/style/Text.js \
  src/ol/tilecoord.js \
  src/ol/tilegrid/TileGrid.js \
  src/ol/tileurlfunction.js \
  src/ol/transform.js \
  src/ol/webgl/Buffer.js \
  src/ol/webgl/Helper.js \
  src/ol/webgl/RenderTarget.js
```

The check verifies 406 functions with no diagnostics. It takes several minutes. To check one file, pass only that file.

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
