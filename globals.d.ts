/**
 * Represents a single pixel in the game.
 */
interface Pixel {
	/** X coordinate of the pixel */
	x: number;
	/** Y coordinate of the pixel */
	y: number;
	/** The element type of the pixel */
	element: string;
	/** The color of the pixel, usually in RGB but can be hex */
	color: string;
	/** Opacity of the pixel (0 = fully transparent, 1 = fully opaque) */
	alpha?: number;

	/** Current temperature of the pixel */
	temp: number;
	/** The tick when the pixel was created */
	start: number;

	/** Whether the pixel is currently burning */
	burning?: boolean;
	/** Time when burning started */
	burnStart?: number;

	/** Charge level of the pixel from 0.0 to 1.0 */
	charge?: number;

	/** Whether the pixel is flipped horizontally (affects behavior grid) */
	flipX?: boolean;
	/** Whether the pixel is flipped vertically (affects behavior grid) */
	flipY?: boolean;
	/** Rotation of the pixel (either 0, 1, 2 or 3) */
	r?: number;
	/** Contents of the pixel, only works when canContain is true (used in pipe and filter) */
	con?: Pixel;

	/**
	 * Any additional custom properties.
	 * Allows dynamic data storage for mods.
	 */
	[key: string]: unknown;
}

/**
 * Creates a pixel at coordinates (x, y)
 * @param element - The name of an element
 * @param x - x coordinate of pixel
 * @param y - y coordinate of pixel
 * @throws {TypeError} If coordinates are out of bounds
 * @example
 * ```js
 * createPixel("wood", 10, 10);
 * ```
 */
declare function createPixel(element: string[] | string, x: number, y: number): void
/**
 * Deletes a pixel at coordinates (x, y)
 * @param x - x coordinate of pixel
 * @param y - y coordinate of pixel
 * @example
 * ```js
 * deletePixel(20, 20);
 * ```
 */
declare function deletePixel(x: number, y: number): void
/**
 * Returns the pixel at the given coordinates.
 * @param x - The x coordinate of the pixel.
 * @param y - The y coordinate of the pixel.
 * @returns The `Pixel` object at the coordinates, or `null` if none exists.
 * @example
 * ```js
 * let pixel = getPixel(2, 15);
 * // pixel is either a Pixel object or null
 * ```
 */
declare function getPixel(x: number, y: number): Pixel | null;
/**
 * Changes the element of an existing pixel at coordinates (x, y)
 * @param pixel - The pixel being changed
 * @param element - The new element
 * @param changetemp - If the pixels temperature should change to be default temprature
 * @example
 * ```js
 * let pixel = getPixel(12, 12); // Get a pixel at 12, 12
 * changePixel(pixel, "ice", false); // Change that pixel to a ice pixel without changing temperature
 * ```
 */
declare function changePixel(pixel: Pixel, element: string, changetemp?: boolean): void
/**
 * Creates a clone of pixel at coordinates (x, y).
 * @param pixel - The pixel being cloned.
 * @param x - The x coordinate of the new pixel.
 * @param y - The y coordinate of the new pixel.
 * @throws {TypeError} If Coordinates are out of bounds
 * @example
 * ```js
 * let pixel = getPixel(12, 12); // Get a pixel at 12, 12
 * clonePixel(pixel, 16, 16); // Create a clone of the pixel at 16, 16
 * ```
 */
declare function clonePixel(pixel: Pixel, x: number, y: number): void
/**
 * Returns true if coordinates (x, y) are empty.
 * If oob is true or the pixel is out of bounds it will return true if ignoreBounds is true.
 * Otherwise it will return false.
 * @param x
 * @param y
 * @param ignoreBounds
 * @param oob

 * @example
 * isEmpty(20, 20, false, false) // Returns true if there is no pixel there
 */
declare function isEmpty(x: number, y: number, ignoreBounds?: boolean, oob?: boolean): boolean
/**
 * Checks if coordinates are out of bounds
 * @param x - x coordinate
 * @param y - y coordinate
 */
declare function outOfBounds(x: number, y: number): boolean
/**
 * Logs a message to the game
 * @param text - text that should be logged
 */
declare function logMessage(text: string): void
/**
 * Attempts to move a pixel to the new coordinates
 * @param pixel - The pixel that will be moved
 * @param nx - New x coordinate of pixel
 * @param ny - New y coordinate of pixel
 * @param leaveBehind - The element that will be left behind if any
 */
declare function tryMove(pixel: Pixel, nx: number, ny: number, leaveBehind?: string, force?: boolean): boolean
/**
 * Moves pixel1 to pixel2 and vice versa
 * @param pixel1 - The first pixel
 * @param pixel2 - The second pixel
 */
declare function swapPixels(pixel1: object, pixel2: object): void
/**
 * Releases count pixels of element around the origin (pixel)
 * @param pixel - Origin of the new pixels
 * @param element - Element that will be releases
 * @param count - How many pixels will be released (capped at 8)
 * @param replaceLiquid - Wheter or not it should replace liquids
 */
declare function releaseElement(pixel: Pixel, element: string, count?: number, replaceLiquid?: boolean): Pixel | void
/**
 * Moves a pixel to coordinates (x, y)
 * @param pixel - The pixel being moved
 * @param x - The new x coordinate
 * @param y - The new y coordinate
 * @throws {TypeError} If ( `x`, `y` )is out of bounds
 * @param leaveBehind If the pixel should leave a clone of itself behind
 */
declare function movePixel(pixel: Pixel, x: number, y: number, leaveBehind?: boolean): void
/**
 * Show a prompt with only text in it.
 *
 * @param text - The text in to show in the prompt.
 * @param handler - The callback to run after the ok button is pressed.
 * @param title - The title for the prompt.
 */
declare function promptText(text: string, handler?: () => void, title?: string): void
/**
 * Show a prompt with confirm/cancel buttons
 *
 * @param text - The text to show in the prompt
 * @param handler - The callback to run. `value` is `true` when "confirm" is pressed, `false`
 * when "cancel" is pressed, and undefined if the close button is pressed.
 * @param title - The title for the prompt
 * @param danger - Whether to colour the "confirm" option red to show that the action is dangerous
 */
declare function promptConfirm(text: string, handler: (value: boolean | undefined) => void, title?: string, danger?: boolean): void
/**
 * Show a prompt asking for text in a textbox.
 *
 * @param text - The text to show in the prompt
 * @param handler - The callback to run. The `value` parameter is is the text in the prompt. It's not
 * called at all if the window is closed directly.
 * @param title - The title for the prompt
 * @param defaultInput - The default value for the textbox
 */
declare function promptInput(text: string, handler: (value: string) => void, title?: string, defaultInput?: string): void
/**
 * Show a prompt to choose between a set of options.
 *
 * @param text - The text to show in the prompt
 * @param handler - The callback to run. The `value` parameter is the choice selected. It's not called
 * at all if the window is closed directly.
 * @param title - The title for the prompt
 * @param defaultInput - The default value for the textbox
 */
declare function promptChoose(text: string, choices: string[], handler: (value: string) => void, title?: string): void
/**
 * Show a prompt to choose between each direction.
 *
 * @param text - The text to show in the prompt
 * @param handler
 * The callback to run. The `value` parameter is the direction selected. It's not called
 * at all if the window is closed directly.
 *
 * The values for the value parameter are:\
 * 0: right\
 * 1: down\
 * 2: left\
 * 3: up
 * @param title - The title for the prompt
 * @param defaultInput - The default value for the textbox
 */
declare function promptDir(text: string, handler: (value: 0 | 1 | 2 | 3) => void, title?: string): void

/** Run a calback every tick */
declare function runEveryTick(callback: () => void): void
/** Run a callback after the game loads. */
declare function runAfterLoad(callback: () => void): void
declare function runAfterAutogen(callback: () => void): void
declare function runPerPixel(callback: (pixel: Pixel) => void): void
/** Run after the canvas is reset. */
declare function runAfterReset(callback: () => void): void

declare function renderEachPixel(callback: (pixel: Pixel, ctx: CanvasRenderingContext2D) => void): void
declare function renderPostPixel(callback: (ctx: CanvasRenderingContext2D) => void): void
declare function renderPrePixel(callback: (ctx: CanvasRenderingContext2D) => void): void

declare function dependOn(modName: string, callback: () => void, forceLoad?: boolean): void
declare function clearLog(): void
declare function pixelColorPick(pixel: Pixel, customColor?: null | string | string[]): string
declare function tryCreate(element: string | string[], x: number, y: number, replace?: boolean): void
declare function tryDelete(x: number, y: number): object | null
declare function modIsEnabled(modName: string): boolean
declare function tpsPrompt(): void
declare function explodeAt(x: number, y: number, radius: number, fire: string): void
declare function mostSimilarElement(s: unknown): string | null
declare function eListAdd(listName: string, itemList: string[] | string): void
declare function drawDefault(ctx: CanvasRenderingContext2D, pixel: Pixel): void
declare function shuffleArray(array: unknown[]): void
declare function pixelTempCheck(pixel: Pixel): void
declare function getNeighbors(pixel: Pixel): Pixel[]
declare function addElement(key: string, obj: GameElement): void
declare function addCanvasLayer(name: string): void
declare function drawPlus(ctx: CanvasRenderingContext2D, color: string, x: number, y: number, scale?: number, opacity?: number): void
declare function drawSquare(ctx: CanvasRenderingContext2D, color: string, x: number, y: number, scale?: number, opacity?: number): void
declare function focusGame(): void
declare function onAddElement(callback: () => void): void
declare function pixelTick(pixel: Pixel, custom?: unknown): void
declare function stainPixel(newPixel: Pixel, color: string | string[], intensity?: number): void
declare function setTPS(newtps: number): void
declare function selectElement(element: string): void
declare function showModManager(): void
declare function showSaves(): void
declare function toggleShift(): void
declare function tick(): void
declare function togglePause(): void
declare function validateMoves(callback: () => void): void
declare function canvasCoord(n: number): number
declare function saveToFile(): void
declare function confirmSave(): void
declare function saveSettings(): void

declare function doDefaults(pixel: Pixel): void
declare function doBurning(pixel: Pixel): void
declare function doHeat(pixel: Pixel): void
declare function doElectricity(pixel: Pixel, step: number): void
declare function doStaining(pixel: Pixel): void
declare function doAirDensity(pixel: Pixel): void

declare function reactPixels(pixel1: Pixel, pixel2: Pixel): void
declare function resetPrompt(confitmed?: boolean): void
declare function resetInterval(newtps?: number): void

/**
 * Returns the pixel coordinates that a line would go through
 *
 * @param x1 Start X coordinate
 * @param y1 Start Y coordinate
 * @param x2 End X coordinate
 * @param y2 End Y coordinate
 * 
 * @param width Line thickness
 *
 * @returns The coordinates as a list of `[x, y]` pairs
 */
declare function lineCoords(x1: number, y1: number, x2: number, y2: number, width?: number): [number, number][]

/**
 * Returns the pixel coordinates a circle of pixels would cover
 *
 * @param x The centre X coordinate
 * @param y The centre Y coordinate
 * @param radius The circle radius
 *
 * @returns The coordinates as a list of `{ x, y }` pairs
 */
declare function circleCoords(x: number, y: number, radius: number): { x: number, y: number }[]

/**
 * Returns the pixel coordinates a rect of pixels would cover
 *
 * @param x1 Top-left X coordinate
 * @param y1 Top-left Y coordinate
 * @param x2 Bottom-right X coordinate
 * @param y2 Bottom-right Y coordinate
 *
 * @returns The coordinates as a list of `{ x, y }` pairs
 */
declare function rectCoords(x1: number, y1: number, x2: number, y2: number): { x: number, y: number }[]

declare function outOfSight(x: number, y: number): boolean
declare function onBorder(x: number, y: number): boolean
declare function onBorderX(x: number): boolean
declare function onBorderY(y: number): boolean

declare let editingPixels: unknown[]
declare let mouseIsDown: boolean
declare let editMode: boolean
declare let showingMenu: string
declare let mouseColor: string
declare let canvasLayersCtx: {
	pixels: CanvasRenderingContext2D,
	gui: CanvasRenderingContext2D
};
declare let mode: "replace" | null

/** The {@link setInterval} ID for the logger */
declare let logInterval: number | null
/** 
 * Set the current view
 * 
 * @param view The view index to set to
 */
declare function setView(view: number): void
/** Toggles edit mode */
declare function toggleEditMode(): void
declare function showPromptScreen(): void
declare function checkPause(): void
declare function closeMenu(): void

/** The current state of the prompt */
declare let promptState: {
	/** The type of the current prompt */
	type: "confirm" | "choose" | "dir" | "text"
	/** The prompt title */
	title?: string
	/** The text in the prompt */
	text?: string
	/** The list of choices (only applies for choose prompts) */
	choices?: string[]
	/** The handler to call when the prompt is confirmed */
	handler?: (data: unknown) => void

	/** Whether the game was paused before the prompt */
	paused?: boolean
	after?: () => void
	html?: string
	danger?: boolean
} | null

/** 
 * Close the currently open menu.
 * 
 * @param nextMenu 
 * If this is set to prompt and the current menu is also prompt, it prevents the prompt element from
 * being hidden in betwen
 */
declare function closeMenu(nextMenu: string): void
/**
 * Shows information about an element
 * 
 * @param element The element to show information about
 * @param back
 */
declare function showInfo(element: string, back: string[] | boolean): void
/**
 * Runs the prompt handler in {@link promptState} and does cleanup
 * 
 * @remarks
 * 
 * The function
 * 
 * 1. Unpauses the game
 * 2. Hides the prompt
 * 3. Sets {@link promptState} to null
 * 4. Runs {@link promptState.handler} if defined
 * 5. Runs {@link promptState.after} if defined
 * 
 * in order. {@link promptState.handler} and {@link promptState.after} are preserved before {@link promptState}
 * is nulled.
 * 
 * @param result The value to pass to the handler
 */
declare function handlePrompt(result: unknown): void

/** Prompts to load from a file */
declare function loadFromFile(): void
/** The data from the previous save loaded with {@link loadFromFile} */
declare let lastSaveJSON: Record<string, any>

// --- Non game specific utilities

// General utilites
/** Randomly chooses an item from the array */
declare function choose<T>(array: T[]): T
/** Averages all values in an array */
declare function mean(arr: number[]): number
/** Averages a set of RGB values */
declare function averageRGB(rgblist: [number, number, number][]): string

// Colour related utilites
/** Convert 3 RGB values to the hex values in the format `#rrggbb`. Outputs are lowercase. */
declare function RGBToHex(rgb: [number, number, number]): string
/**
 * Parses a hex string in the format `#rrggbb`. Case insensitive.
 * Returns null if it can't parse the string.
 */
declare function hexToRGB(hex: string): { r: number, g: number, b: number } | null

// These descriptions are stolen from https://gist.github.com/mjackson/5311256, which is also
// where the game's code gets it from.
/**
 * Converts an RGB color value to HSL. Conversion formula
 * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
 * Assumes r, g, and b are contained in the set [0, 255] and
 * returns h, s, and l in the set [0, 1].
 *
 * @param - The red color value
 * @param - The green color value
 * @param - The blue color value
 * @return - The HSL representation
 */
declare function RGBToHSL(rgb: [number, number, number]): [number, number, number]

/**
 * Converts an HSL color value to RGB. Conversion formula
 * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
 * Assumes h, s, and l are contained in the set [0, 1] and
 * returns r, g, and b in the set [0, 255].
 *
 * @param - The hue
 * @param - The saturation
 * @param - The lightness
 * @return - The RGB representation
 */
declare function HSLtoRGB(hsl: [number, number, number]): [number, number, number]

/**
 * A behaviour. A more detailed explanation is in {@link https://sandboxels.wiki.gg/wiki/Behavior the wiki}.
 */
type Behavior = string[] | string[][]

interface ElementReaction {
	elem1?: string | null | (string | null)[]
	elem2?: string | null | (string | null)[]
	color1?: string
	color2?: string
	chance?: number
	temp1?: number
	temp2?: number
	attr1?: { [key: string]: unknown }
	attr2?: { [key: string]: unknown }
	tempMin?: number
	tempMax?: number
	oneway?: boolean
	charged?: boolean
	burning1?: boolean
	burning2?: boolean
	y?: [number, number]
	setting?: string
	charge1?: number
	charge2?: number
	stain1?: string
	stain2?: string
	func?: ((pixel1: Pixel, pixel2: Pixel) => void)
}

interface Behaviors {
	POWDER_OLD: Behavior
	POWDER: (pixel: Pixel) => void
	AGPOWDER: Behavior
	LIQUID_OLD: Behavior
	LIQUID: (pixel: Pixel) => void
	SUPERFLUID_OLD: Behavior
	SUPERFLUID: (pixel: Pixel) => void
	LIGHTWEIGHT: Behavior
	SLIDE: Behavior
	AGLIQUID: Behavior
	WALL: Behavior
	UL_UR: Behavior
	UL_UR_OPTIMIZED: (pixel: Pixel) => void
	GAS_OLD: Behavior
	GAS: (pixel: Pixel) => void
	DGAS_OLD: string
	DGAS: (pixel: Pixel) => void
	SUPPORT: Behavior
	SUPPORT_POWDER: Behavior
	DELETE: Behavior
	FILL: Behavior
	CLONER: Behavior
	CLONE_ON_CLICK: (pixel: Pixel, element: string) => void
	STAIN_ON_MIX: (pixel1: Pixel, pixel2: Pixel) => void
	STURDYPOWDER_OLD: Behavior
	STURDYPOWDER: (pixel: Pixel) => void
	SELF_DELETE: Behavior
	FOAM: Behavior
	BUBBLE: Behavior
	STICKY: Behavior
	MOLTEN: (pixel: Pixel) => void
	MOLTEN_OLD: Behavior
	RADPOWDER: Behavior
	RADMOLTEN: Behavior
	RADLIQUID: Behavior
	BOUNCY: (pixel: Pixel) => void
	FEEDPIXEL: (pixel: Pixel) => void
	KILLPIXEL1: (pixel: Pixel) => void
	KILLPIXEL2: (pixel1: Pixel, pixel2: Pixel) => void
	FLY: (pixel: Pixel) => void
	CRAWLER2: (pixel: Pixel, onHit?: boolean, afterMove?: boolean) => void
	CRAWLER: (pixel: Pixel) => void
	ABSORB: (pixel: Pixel, limit?: number, rate?: number) => void
	RELEASE_MOISTURE: (pixel: Pixel) => void
	DO_TICK: (pixel: Pixel) => void
	SEEDRISE: (pixel: Pixel) => void
}

declare let behaviors: Behaviors

type RenderPresets = (pixel: Pixel, ctx: CanvasRenderingContext2D) => void

declare let renderPresets: {
	HEATGLOW: RenderPresets
	WOODCHAR: RenderPresets
	PLANTCHAR: RenderPresets
	CHARCOALHEAT: RenderPresets
	HUESHIFT: RenderPresets
	MOLTEN: RenderPresets
	BORDER: RenderPresets
	LED: RenderPresets

	[key: string]: RenderPresets
}

declare let loadedMods: string[]
declare let enabledMods: string[]

declare let defaultCooldown: number

declare const eLists: {
	ANIMAL: string[]
	CLEANANIMAL: string[]
	SEEDS: string[]
	SOIL: string[]
	CRAWLTHRU: string[]
	HIVESPACE: string[]

	[key: string]: string[]
}

declare let pixelTicks: number

declare let currentElement: string

declare let isMobile: boolean

declare let currentPixels: Pixel[]

interface Views {
	[key: string]: unknown
}

declare let viewInfo: Record<string, Views>

declare let elements: Record<string, GameElement>

declare let pixelMap: (Pixel | null)[][]

declare const squareCoords: [number, number][]
declare const adjacentCoords: [number, number][]
declare const squareCoordsShuffle: [number, number][]
declare const adjacentCoordsShuffle: [number, number][]
declare const interactCoords: [number, number][]
declare const biCoords: [number, number][]

declare let mousePos: { "x": number, "y": number }
declare let mouseSize: number
declare let canvas: HTMLElement

declare let canvasLayers: {
	pixels: HTMLCanvasElement
	gui: HTMLCanvasElement

	[key: string]: HTMLCanvasElement
}

declare let canvasLayersPre: HTMLCanvasElement[]
declare let canvasLayersPost: HTMLCanvasElement[]

declare let settings: {
	[key: string]: unknown
}

declare let keybinds: {
	[key: string]: () => any
}

declare let shiftDown: number
declare let shaping: number
declare let shapeStart: { "x": number, "y": number } | null
declare let placingImage: HTMLImageElement | null
declare let dragStart: number | null
declare let pixelSizeHalf: number
/** The context */
declare let ctx: CanvasRenderingContext2D | null

declare let tps: number
/** Whether the html file was openned locally */
declare let isLocalFile: boolead

declare let view: number

declare let paused: boolean
declare type HexColor = string

declare let btemp: {
	[key: string]: unknown
}

declare let textures: {
	GLASS: string[]
	BRICK: string[]

	[key: string]: string[]
}

declare let langCode: string | null
declare let lang: {
	[key: string]: string
}

type MainCategories =
	| "tools"
	| "land"
	| "liquids"
	| "life"
	| "powders"
	| "solids"
	| "energy"
	| "weapons"
	| "gases"
	| "food"
	| "machines"
	| "special"
	| "states";

type Category = MainCategories | (string & Record<never, never>);

/** The height of the canvas in pixels */
declare let height: number
/** The width of the canvas in pixels */
declare let width: number
/** The size of each pixel (on the canvas) in pixels on the canvas */
declare let pixelSize: number

// Some of these might be wrong
interface GameElement {
	/** The autogenerated ID for an element. */
	id?: number
	/** The name of the element */
	name?: string
	/** Any aliases for an element (e.g. alcohol is aliased as ethanol ingame) */
	alias?: string | string[]
	/** The category an element belongs to */
	category?: Category
	/** A description for the element */
	desc?: string
	/** Extra info about an element */
	extraInfo?: string
	/** Related element(s). */
	related?: string | string[]
	hidden?: boolean
	/** Whether to show an element with dark text (default false) */
	darkText?: boolean
	/** Whether an element should be placeable (default false) */
	canPlace?: boolean
	/** Whether to hide an element in cheerful mode or not (default false) */
	nocheer?: boolean
	forceAutoGen?: boolean
	/**
	 * The colour or set of colours for an element. One is randomly selected if there's
	 * an array.
	 */
	color?: HexColor | HexColor[]
	colorObject?: { r: number; g: number; b: number }[]
	colorOn?: string | string[]
	customColor?: boolean
	singleColor?: boolean
	forceSaveColor?: boolean
	colorPattern?: string[]
	colorKey?: { [key: string]: string }
	alpha?: number
	glow?: boolean
	firedColors?: { [element: string]: string[] }
	behavior?: Behavior | ((...args: any[]) => void)
	behaviorOn?: Behavior | ((...args: any[]) => void)
	/** The function to run every tick for a pixel. The pixel is provided as an argument */
	tick?: ((pixel: Pixel) => void)
	onClicked?: (pixel: Pixel) => void
	tick1?: (pixel: Pixel) => void
	tick2?: (pixel: Pixel) => void
	tool?: (pixel: Pixel) => void
	onMouseUp?: () => void
	onMouseDown?: (e: MouseEvent) => void
	/** Run when an element is selected. */
	onSelect?: () => void
	onUnselect?: () => void
	onPlace?: (pixel: Pixel) => void
	/** Run when the elements temperature reaches `stateHigh` */
	onStateHigh?: (pixel: Pixel) => void
	/** Callback run when an element is deleted. */
	onDelete?: (pixel: Pixel) => void
	onChange?: (pixel: Pixel) => void
	onPress?: (pixel: Pixel) => void
	/** Run when a pixel is mixed. The pixel is provided as an argument. */
	onMix?: (pixel: Pixel) => void
	/** Run when a pixel is broken. The pixel is provided as an argument. */
	onBreak?: (pixel: Pixel) => void
	perTick?: () => void
	hoverStat?: (pixel: Pixel) => string
	/** The renderer for an element */
	renderer?: (pixel: Pixel, ctx: CanvasRenderingContext2D) => void
	/** The reactions for an element */
	reactions?: Record<string, ElementReaction>

	temp?: number
	/** The temperature at which to transitition into {@link stateLow} */
	tempLow?: number
	/** The element to transition into when the temperature is {@link tempLow} */
	stateLow?: string | null | (string | null)[]
	/** 
	 * The prefix for the name to give to the autogenerated element if {@link stateLow} is 
	 * unset. 
	 * 
	 * If this and {@link stateLow} are unset, it will add the suffix `_ice` to the
	 * element's name, after removing `liquid_` (if it's a prefix) and `_water` (if it's a
	 * suffix). (freezing)
	 */
	stateLowName?: string
	/** The colour (s) to set to {@link stateLow} after freezing. */
	stateLowColor?: HexColor | HexColor[]
	/** The multiplier to the default colours for {@link stateLow} after freezing. */
	stateLowColorMultiplier?: number[] | number

	/** The temperature at which the element changes to the element provided by `stateHigh` */
	tempHigh?: number
	/** The element to change to at `tempHigh` */
	stateHigh?: string | null | (string | null)[]
	/** 
	 * The prefix for the name to give to the autogenerated element if {@link stateHigh} is 
	 * unset. 
	 * 
	 * If this and {@link stateHigh} are unset, it will add the suffix `_gas` to the
	 * element's name, after removing `liquid_` and `molten_` if they're prefixes and it's
	 * a liquid. (evaporation)
	 */
	stateHighName?: string
	/** The colour (s) to set to {@link stateHigh} after freezing. */
	stateHighColor?: string
	/** The multiplier to the default colours for {@link stateHigh} after freezing. */
	stateHighColorMultiplier?: number[] | number

	extraTempLow?: { [temperature: number]: string | string[] }
	extraTempHigh?: { [temperature: number]: string | string[] }

	/** The state of an element */
	state?: "solid" | "liquid" | "gas"
	/** The density of an element in kg/m³*/
	density?: number
	insulate?: boolean
	viscosity?: number

	/** How conductive an element is */
	conduct?: number
	ignoreConduct?: string[]
	superconductAt?: number
	/** If non zero, the speed at which an element should stain other elements [0-1] */
	stain?: number
	stainSelf?: boolean

	charge?: number
	/** Whether an element can be dragged without shift. Defaults to true. */
	movable?: boolean
	/** 
	 * The probability for an element to break. If it's 0, it has a 25% chance to break with
	 * the smash tool (100% with shift), and if it's 1, it's impossible to break. If unset,
	 * it defaults to 1.
	 */
	hardness?: number
	/** The set of properties to set on pixel creation. */
	properties?: { [key: string]: unknown }
	/** The maximum size for the cursor when placing an element. */
	maxSize?: number

	/** How much food a pixel needs to eat before laying an egg based on {@link egg}. Defaults to 30.*/
	foodNeed?: number
	/** The element eggs hatch into. Ignored if {@link egg} is set. */
	baby?: string
	/** The type of egg a pixel lays. */
	egg?: string
	/** The colour of eggs to lay. */
	eggColor?: HexColor | HexColor[]

	/** Whether an element is food or not */
	isFood?: boolean
	/** Whether an element is a gas or not. */
	isGas?: boolean

	seed?: string | boolean
	noMix?: boolean
	ignoreAir?: boolean
	excludeRandom?: boolean
	cooldown?: number
	ignore?: (string | string[])[]
	canContain?: boolean
	extinguish?: boolean

	/** The colour(s) of fire to burn with */
	fireColor?: HexColor | HexColor[]
	/** The element(s) to burn into. */
	burnInto?: string | string[]
	/** The amount of time to burn for */
	burnTime?: number
	/** 
	 * The flammability of an element. If the element starts burning and this
	 * is unset, it stops burning. 
	 */
	burn?: number
	/** The element(s) to be in the fire. */
	fireElement?: string | string[]

	rotatable?: boolean
	flippableX?: boolean
	flippableY?: boolean

	/** The element or list of elements to break into. */
	breakInto?: string | string[]
	/** The colour(s) to set on the elements to break into */
	breakIntoColor?: HexColor | HexColor[]
	/** Prioritizes (positive) or deprioritizes (negative) tick order (integer; default 0) */
	updateOrder?: number
	hoverRender?: (ctx: CanvasRenderingContext2D) => void

	/**
	 * Any additional custom properties.
	 * Allows element data storage for mods.
	 */
	[key: string]: unknown;
}

/** An element saved in the raw data format */
type SavedElement = Pick<GameElement, "color" | "temp" | "element"> & Record<string, unknown>

/** The game version as stored in saves */
type GameVersion = `${number}.${number}.${number}`

/** Metadata about a save */
type SaveMetadata = {
    /** The name of the save */
    name: string,
    /** The description of the save */
    desc: string,
    /** The author of the save */
    author: string,

    /** The save format version the save was created with */
    saveVersion: `sb${number}`,
    /** The game version the save was created with */
    gameVersion: GameVersion,

    /** The timestamp of when the save was created */
    created: number,
    /** The timestamp of when the save was updated */
    updated: number,
    /** The UUID of the save */
    uuid: string,
    /** The index of the save in a series */
    seriesIndex: 0,
    /** The UUID for the save's series */
    seriesID: string,

    /** The URL of the page where the save was created */
    url: string,
    /** Any tags assigned to the save */
    tags: unknown[]
}

/** A save's configuration */
type SaveConfig = {
    /** All settings bundled with the save */
    settings: Record<string, unknown>,
    /** All mods bundled with the save */
    mods: string[],
    /** The elapsed pixel ticks */
    pixelTicks: number,
    /** The height of the save */
    height: number,
    /** The width of the save */
    width: number,
    /** The {@link pixelSize} for a save */
    pixelSize: number,

    /** The previous setting for TPS */
    tps: number,
    /** The element selected at the time of the save's creation */
    currentElement: string,
    /** The mode selected when the save was created */
    view: number,
    /** Whether the game was paused when the save was created */
    paused: boolean,
    /** The size of the cursor when the save was created */
    mouseSize: number,
    border: 0
}

/** A save created with raw data included */
type RawDataSave = {
    /** Metadata about the save */
    meta: SaveMetadata,
    /** The configuration of the save */
    saveConfig: SaveConfig,
    /** The codes used with the save */
    codes: Record<string, never>,
    /** The save's pixelmap */
    pixelMap: (SavedElement | 0)[][],
    /** The set of relations in the save */
    relations: RelationTable
}

/** A save with a compressed pixelmap */
type NormalSave = {
    /** Metadata about the save */
    meta: SaveMetadata,
    /** The configuration of the save */
    saveConfig: SaveConfig,
    /** The codes used with the save */
    codes: Record<string, string>,
    /** The save's compressed pixelmap */
    pixelMap: string
    /** The set of relations in the save */
    relations: RelationTable
}

/**
 * Generates a save
 * 
 * @param pixelMap The pixelmap to generate from. Uses the canvas if not specified.
 * @param options The options to generate with. Defaults to `{}`.
 * @param options.raw If true, doesn't compress the pixelmap.
 * 
 * @param options.mods  
 * If not false, `mods` is set to {@link enabledMods}. Otherwise, `mods` is set to `[]`
 * 
 * @param options.settings 
 * If not false, `settings` is set to all the items in {@link settings},
 * except for those in {@link vitalSettings}
 * 
 * @param options.name The name to assign to the save
 * @param options.desc The description to assign to the save
 * @param options.author The author to assign to the save
 * @param options.tags Any tags to assign to the save
 * 
 * @param options.keep
 * A custom list of properties to keep. Overrides the list in {@link basicProperties}.
 * 
 * @returns
 * The generated save. {@link NormalSave} if `raw` is `false` and {@link RawDataSave} otherwise
 */
declare function generateSave(
    pixelMap?: (Pixel | null)[][],
    options?: {
        raw?: true
        mods?: boolean
        settings?: boolean
        name?: string
        desc?: string
        author?: string
        tags?: unknown[]
        keep?: string[]
    }
): NormalSave | RawDataSave
