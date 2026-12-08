/**
 * Defines a relation type
 *
 * @see {@link relationTypes}
 */
type RelationType = {
    /** Whether to follow gravity or not */
    autoMove: boolean;
};

/** Information about a relation */
type RelationInfo = {
    /**
     * The type of a relation. As of v1.15, the game sets this based on pixel
     * movability inside `checkRelations()`
     *
     * @see {@link relationTypes}
     */
    type: number;

    /* The last tick where the relation was moved */
    lastMove: number;

    /* The pixels in the relation */
    p: Pixel[];
};

/** A set of relations */
type RelationTable = {
    [item: number]: RelationInfo;

    /* The next available ID */
    _id: number;
};

/** The relation types that are available to {@link RelationInfo.type} */
declare let relationTypes: Record<number, RelationType>;

/** The set of current relations */
declare let currentRelations: RelationTable;

/**
 * Tries to get a relation, returning null if not found
 *
 * @param id The ID of the relation to get
 * @returns The relation or `null`
 */
declare function getRelation(id: number): RelationInfo | null;

/**
 * Tries to move a relation
 *
 * @param relation The ID of the relation to move
 * @param dirX The amount to move in the `x` axis
 * @param dirY The amount to move in the `y` axis
 * @param forceTry
 *   Force doing the motion, even if `lastMove` is the same as `pixelTicks`
 *
 * @returns Whether the relation was moved or not
 */
declare function tryMoveRelation(
    relation: number,
    dirX: number,
    dirY: number,
    forceTry: boolean,
): boolean;
