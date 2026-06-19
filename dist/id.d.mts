//#region src/id.d.ts
type IdLiteral = null | undefined | string | number | boolean;
declare function of(v: IdLiteral): string;
//#endregion
export { IdLiteral, of };