/**
 * Mask editing by hand: a wand that flood selects by colour on the source
 * image, a brush that adds and erases, a lasso that fills the polygon it
 * draws. The mask lives in image pixels, one byte a pixel, 0 drops and
 * 255 keeps, so it lines up with the source at any zoom. The algorithms
 * are plain functions in mask-ops; `maskEditor` in mask-editor binds them
 * to a canvas.
 */

export { MASK_TOOLS, maskHint, colourDistance, wandSelect, pointInPolygon, polygonFill, rectFill, ellipseFill, morphMask, smoothMask, applySelection, stampDisc, strokeSegment, invertMask, maskCoverage, nextBrushSize, maskRgba, tintRgba, parseRgb, type MaskTool, type MaskMode, type MaskPt, type MaskPixels, type MaskToolDef, type MaskOutput } from './mask-ops'
export { maskEditor, type MaskSource, type MaskEditorState, type MaskEditorOptions, type MaskEditorHandle } from './mask-editor'
