
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model DataSource
 * 商业授权状态：approved / pending / restricted
 */
export type DataSource = $Result.DefaultSelection<Prisma.$DataSourcePayload>
/**
 * Model Word
 * 单词主表
 */
export type Word = $Result.DefaultSelection<Prisma.$WordPayload>
/**
 * Model WordSense
 * 义项
 */
export type WordSense = $Result.DefaultSelection<Prisma.$WordSensePayload>
/**
 * Model WordForm
 * 词形变化
 */
export type WordForm = $Result.DefaultSelection<Prisma.$WordFormPayload>
/**
 * Model ExamCategory
 * 考试类别
 */
export type ExamCategory = $Result.DefaultSelection<Prisma.$ExamCategoryPayload>
/**
 * Model WordExamTag
 * 单词 × 考试标签
 */
export type WordExamTag = $Result.DefaultSelection<Prisma.$WordExamTagPayload>
/**
 * Model SceneCategory
 * 场景分类
 */
export type SceneCategory = $Result.DefaultSelection<Prisma.$SceneCategoryPayload>
/**
 * Model WordSceneRelation
 * 单词 × 场景关联
 */
export type WordSceneRelation = $Result.DefaultSelection<Prisma.$WordSceneRelationPayload>
/**
 * Model LearningRecord
 * 学习记录
 */
export type LearningRecord = $Result.DefaultSelection<Prisma.$LearningRecordPayload>
/**
 * Model RecommendationLog
 * 推荐审计
 */
export type RecommendationLog = $Result.DefaultSelection<Prisma.$RecommendationLogPayload>
/**
 * Model SceneImportReport
 * 场景导入缺口快照
 */
export type SceneImportReport = $Result.DefaultSelection<Prisma.$SceneImportReportPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more DataSources
 * const dataSources = await prisma.dataSource.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more DataSources
   * const dataSources = await prisma.dataSource.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.dataSource`: Exposes CRUD operations for the **DataSource** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DataSources
    * const dataSources = await prisma.dataSource.findMany()
    * ```
    */
  get dataSource(): Prisma.DataSourceDelegate<ExtArgs>;

  /**
   * `prisma.word`: Exposes CRUD operations for the **Word** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Words
    * const words = await prisma.word.findMany()
    * ```
    */
  get word(): Prisma.WordDelegate<ExtArgs>;

  /**
   * `prisma.wordSense`: Exposes CRUD operations for the **WordSense** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WordSenses
    * const wordSenses = await prisma.wordSense.findMany()
    * ```
    */
  get wordSense(): Prisma.WordSenseDelegate<ExtArgs>;

  /**
   * `prisma.wordForm`: Exposes CRUD operations for the **WordForm** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WordForms
    * const wordForms = await prisma.wordForm.findMany()
    * ```
    */
  get wordForm(): Prisma.WordFormDelegate<ExtArgs>;

  /**
   * `prisma.examCategory`: Exposes CRUD operations for the **ExamCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExamCategories
    * const examCategories = await prisma.examCategory.findMany()
    * ```
    */
  get examCategory(): Prisma.ExamCategoryDelegate<ExtArgs>;

  /**
   * `prisma.wordExamTag`: Exposes CRUD operations for the **WordExamTag** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WordExamTags
    * const wordExamTags = await prisma.wordExamTag.findMany()
    * ```
    */
  get wordExamTag(): Prisma.WordExamTagDelegate<ExtArgs>;

  /**
   * `prisma.sceneCategory`: Exposes CRUD operations for the **SceneCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SceneCategories
    * const sceneCategories = await prisma.sceneCategory.findMany()
    * ```
    */
  get sceneCategory(): Prisma.SceneCategoryDelegate<ExtArgs>;

  /**
   * `prisma.wordSceneRelation`: Exposes CRUD operations for the **WordSceneRelation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WordSceneRelations
    * const wordSceneRelations = await prisma.wordSceneRelation.findMany()
    * ```
    */
  get wordSceneRelation(): Prisma.WordSceneRelationDelegate<ExtArgs>;

  /**
   * `prisma.learningRecord`: Exposes CRUD operations for the **LearningRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LearningRecords
    * const learningRecords = await prisma.learningRecord.findMany()
    * ```
    */
  get learningRecord(): Prisma.LearningRecordDelegate<ExtArgs>;

  /**
   * `prisma.recommendationLog`: Exposes CRUD operations for the **RecommendationLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RecommendationLogs
    * const recommendationLogs = await prisma.recommendationLog.findMany()
    * ```
    */
  get recommendationLog(): Prisma.RecommendationLogDelegate<ExtArgs>;

  /**
   * `prisma.sceneImportReport`: Exposes CRUD operations for the **SceneImportReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SceneImportReports
    * const sceneImportReports = await prisma.sceneImportReport.findMany()
    * ```
    */
  get sceneImportReport(): Prisma.SceneImportReportDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    DataSource: 'DataSource',
    Word: 'Word',
    WordSense: 'WordSense',
    WordForm: 'WordForm',
    ExamCategory: 'ExamCategory',
    WordExamTag: 'WordExamTag',
    SceneCategory: 'SceneCategory',
    WordSceneRelation: 'WordSceneRelation',
    LearningRecord: 'LearningRecord',
    RecommendationLog: 'RecommendationLog',
    SceneImportReport: 'SceneImportReport'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "dataSource" | "word" | "wordSense" | "wordForm" | "examCategory" | "wordExamTag" | "sceneCategory" | "wordSceneRelation" | "learningRecord" | "recommendationLog" | "sceneImportReport"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      DataSource: {
        payload: Prisma.$DataSourcePayload<ExtArgs>
        fields: Prisma.DataSourceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DataSourceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DataSourceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>
          }
          findFirst: {
            args: Prisma.DataSourceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DataSourceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>
          }
          findMany: {
            args: Prisma.DataSourceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>[]
          }
          create: {
            args: Prisma.DataSourceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>
          }
          createMany: {
            args: Prisma.DataSourceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DataSourceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>[]
          }
          delete: {
            args: Prisma.DataSourceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>
          }
          update: {
            args: Prisma.DataSourceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>
          }
          deleteMany: {
            args: Prisma.DataSourceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DataSourceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DataSourceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataSourcePayload>
          }
          aggregate: {
            args: Prisma.DataSourceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDataSource>
          }
          groupBy: {
            args: Prisma.DataSourceGroupByArgs<ExtArgs>
            result: $Utils.Optional<DataSourceGroupByOutputType>[]
          }
          count: {
            args: Prisma.DataSourceCountArgs<ExtArgs>
            result: $Utils.Optional<DataSourceCountAggregateOutputType> | number
          }
        }
      }
      Word: {
        payload: Prisma.$WordPayload<ExtArgs>
        fields: Prisma.WordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>
          }
          findFirst: {
            args: Prisma.WordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>
          }
          findMany: {
            args: Prisma.WordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>[]
          }
          create: {
            args: Prisma.WordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>
          }
          createMany: {
            args: Prisma.WordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>[]
          }
          delete: {
            args: Prisma.WordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>
          }
          update: {
            args: Prisma.WordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>
          }
          deleteMany: {
            args: Prisma.WordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordPayload>
          }
          aggregate: {
            args: Prisma.WordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWord>
          }
          groupBy: {
            args: Prisma.WordGroupByArgs<ExtArgs>
            result: $Utils.Optional<WordGroupByOutputType>[]
          }
          count: {
            args: Prisma.WordCountArgs<ExtArgs>
            result: $Utils.Optional<WordCountAggregateOutputType> | number
          }
        }
      }
      WordSense: {
        payload: Prisma.$WordSensePayload<ExtArgs>
        fields: Prisma.WordSenseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WordSenseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WordSenseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>
          }
          findFirst: {
            args: Prisma.WordSenseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WordSenseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>
          }
          findMany: {
            args: Prisma.WordSenseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>[]
          }
          create: {
            args: Prisma.WordSenseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>
          }
          createMany: {
            args: Prisma.WordSenseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WordSenseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>[]
          }
          delete: {
            args: Prisma.WordSenseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>
          }
          update: {
            args: Prisma.WordSenseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>
          }
          deleteMany: {
            args: Prisma.WordSenseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WordSenseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WordSenseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSensePayload>
          }
          aggregate: {
            args: Prisma.WordSenseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWordSense>
          }
          groupBy: {
            args: Prisma.WordSenseGroupByArgs<ExtArgs>
            result: $Utils.Optional<WordSenseGroupByOutputType>[]
          }
          count: {
            args: Prisma.WordSenseCountArgs<ExtArgs>
            result: $Utils.Optional<WordSenseCountAggregateOutputType> | number
          }
        }
      }
      WordForm: {
        payload: Prisma.$WordFormPayload<ExtArgs>
        fields: Prisma.WordFormFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WordFormFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WordFormFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>
          }
          findFirst: {
            args: Prisma.WordFormFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WordFormFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>
          }
          findMany: {
            args: Prisma.WordFormFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>[]
          }
          create: {
            args: Prisma.WordFormCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>
          }
          createMany: {
            args: Prisma.WordFormCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WordFormCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>[]
          }
          delete: {
            args: Prisma.WordFormDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>
          }
          update: {
            args: Prisma.WordFormUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>
          }
          deleteMany: {
            args: Prisma.WordFormDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WordFormUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WordFormUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordFormPayload>
          }
          aggregate: {
            args: Prisma.WordFormAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWordForm>
          }
          groupBy: {
            args: Prisma.WordFormGroupByArgs<ExtArgs>
            result: $Utils.Optional<WordFormGroupByOutputType>[]
          }
          count: {
            args: Prisma.WordFormCountArgs<ExtArgs>
            result: $Utils.Optional<WordFormCountAggregateOutputType> | number
          }
        }
      }
      ExamCategory: {
        payload: Prisma.$ExamCategoryPayload<ExtArgs>
        fields: Prisma.ExamCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>
          }
          findFirst: {
            args: Prisma.ExamCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>
          }
          findMany: {
            args: Prisma.ExamCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>[]
          }
          create: {
            args: Prisma.ExamCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>
          }
          createMany: {
            args: Prisma.ExamCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>[]
          }
          delete: {
            args: Prisma.ExamCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>
          }
          update: {
            args: Prisma.ExamCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>
          }
          deleteMany: {
            args: Prisma.ExamCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ExamCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCategoryPayload>
          }
          aggregate: {
            args: Prisma.ExamCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExamCategory>
          }
          groupBy: {
            args: Prisma.ExamCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<ExamCategoryCountAggregateOutputType> | number
          }
        }
      }
      WordExamTag: {
        payload: Prisma.$WordExamTagPayload<ExtArgs>
        fields: Prisma.WordExamTagFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WordExamTagFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WordExamTagFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>
          }
          findFirst: {
            args: Prisma.WordExamTagFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WordExamTagFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>
          }
          findMany: {
            args: Prisma.WordExamTagFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>[]
          }
          create: {
            args: Prisma.WordExamTagCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>
          }
          createMany: {
            args: Prisma.WordExamTagCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WordExamTagCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>[]
          }
          delete: {
            args: Prisma.WordExamTagDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>
          }
          update: {
            args: Prisma.WordExamTagUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>
          }
          deleteMany: {
            args: Prisma.WordExamTagDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WordExamTagUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WordExamTagUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordExamTagPayload>
          }
          aggregate: {
            args: Prisma.WordExamTagAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWordExamTag>
          }
          groupBy: {
            args: Prisma.WordExamTagGroupByArgs<ExtArgs>
            result: $Utils.Optional<WordExamTagGroupByOutputType>[]
          }
          count: {
            args: Prisma.WordExamTagCountArgs<ExtArgs>
            result: $Utils.Optional<WordExamTagCountAggregateOutputType> | number
          }
        }
      }
      SceneCategory: {
        payload: Prisma.$SceneCategoryPayload<ExtArgs>
        fields: Prisma.SceneCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SceneCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SceneCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>
          }
          findFirst: {
            args: Prisma.SceneCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SceneCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>
          }
          findMany: {
            args: Prisma.SceneCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>[]
          }
          create: {
            args: Prisma.SceneCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>
          }
          createMany: {
            args: Prisma.SceneCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SceneCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>[]
          }
          delete: {
            args: Prisma.SceneCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>
          }
          update: {
            args: Prisma.SceneCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>
          }
          deleteMany: {
            args: Prisma.SceneCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SceneCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SceneCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneCategoryPayload>
          }
          aggregate: {
            args: Prisma.SceneCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSceneCategory>
          }
          groupBy: {
            args: Prisma.SceneCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<SceneCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.SceneCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<SceneCategoryCountAggregateOutputType> | number
          }
        }
      }
      WordSceneRelation: {
        payload: Prisma.$WordSceneRelationPayload<ExtArgs>
        fields: Prisma.WordSceneRelationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WordSceneRelationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WordSceneRelationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>
          }
          findFirst: {
            args: Prisma.WordSceneRelationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WordSceneRelationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>
          }
          findMany: {
            args: Prisma.WordSceneRelationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>[]
          }
          create: {
            args: Prisma.WordSceneRelationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>
          }
          createMany: {
            args: Prisma.WordSceneRelationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WordSceneRelationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>[]
          }
          delete: {
            args: Prisma.WordSceneRelationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>
          }
          update: {
            args: Prisma.WordSceneRelationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>
          }
          deleteMany: {
            args: Prisma.WordSceneRelationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WordSceneRelationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WordSceneRelationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WordSceneRelationPayload>
          }
          aggregate: {
            args: Prisma.WordSceneRelationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWordSceneRelation>
          }
          groupBy: {
            args: Prisma.WordSceneRelationGroupByArgs<ExtArgs>
            result: $Utils.Optional<WordSceneRelationGroupByOutputType>[]
          }
          count: {
            args: Prisma.WordSceneRelationCountArgs<ExtArgs>
            result: $Utils.Optional<WordSceneRelationCountAggregateOutputType> | number
          }
        }
      }
      LearningRecord: {
        payload: Prisma.$LearningRecordPayload<ExtArgs>
        fields: Prisma.LearningRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LearningRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LearningRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>
          }
          findFirst: {
            args: Prisma.LearningRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LearningRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>
          }
          findMany: {
            args: Prisma.LearningRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>[]
          }
          create: {
            args: Prisma.LearningRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>
          }
          createMany: {
            args: Prisma.LearningRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LearningRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>[]
          }
          delete: {
            args: Prisma.LearningRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>
          }
          update: {
            args: Prisma.LearningRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>
          }
          deleteMany: {
            args: Prisma.LearningRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LearningRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LearningRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LearningRecordPayload>
          }
          aggregate: {
            args: Prisma.LearningRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLearningRecord>
          }
          groupBy: {
            args: Prisma.LearningRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<LearningRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.LearningRecordCountArgs<ExtArgs>
            result: $Utils.Optional<LearningRecordCountAggregateOutputType> | number
          }
        }
      }
      RecommendationLog: {
        payload: Prisma.$RecommendationLogPayload<ExtArgs>
        fields: Prisma.RecommendationLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RecommendationLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RecommendationLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>
          }
          findFirst: {
            args: Prisma.RecommendationLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RecommendationLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>
          }
          findMany: {
            args: Prisma.RecommendationLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>[]
          }
          create: {
            args: Prisma.RecommendationLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>
          }
          createMany: {
            args: Prisma.RecommendationLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RecommendationLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>[]
          }
          delete: {
            args: Prisma.RecommendationLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>
          }
          update: {
            args: Prisma.RecommendationLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>
          }
          deleteMany: {
            args: Prisma.RecommendationLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RecommendationLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RecommendationLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecommendationLogPayload>
          }
          aggregate: {
            args: Prisma.RecommendationLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRecommendationLog>
          }
          groupBy: {
            args: Prisma.RecommendationLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<RecommendationLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.RecommendationLogCountArgs<ExtArgs>
            result: $Utils.Optional<RecommendationLogCountAggregateOutputType> | number
          }
        }
      }
      SceneImportReport: {
        payload: Prisma.$SceneImportReportPayload<ExtArgs>
        fields: Prisma.SceneImportReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SceneImportReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SceneImportReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>
          }
          findFirst: {
            args: Prisma.SceneImportReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SceneImportReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>
          }
          findMany: {
            args: Prisma.SceneImportReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>[]
          }
          create: {
            args: Prisma.SceneImportReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>
          }
          createMany: {
            args: Prisma.SceneImportReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SceneImportReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>[]
          }
          delete: {
            args: Prisma.SceneImportReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>
          }
          update: {
            args: Prisma.SceneImportReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>
          }
          deleteMany: {
            args: Prisma.SceneImportReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SceneImportReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SceneImportReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SceneImportReportPayload>
          }
          aggregate: {
            args: Prisma.SceneImportReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSceneImportReport>
          }
          groupBy: {
            args: Prisma.SceneImportReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<SceneImportReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.SceneImportReportCountArgs<ExtArgs>
            result: $Utils.Optional<SceneImportReportCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type DataSourceCountOutputType
   */

  export type DataSourceCountOutputType = {
    words: number
    senses: number
    forms: number
    examTags: number
    sceneNotes: number
  }

  export type DataSourceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    words?: boolean | DataSourceCountOutputTypeCountWordsArgs
    senses?: boolean | DataSourceCountOutputTypeCountSensesArgs
    forms?: boolean | DataSourceCountOutputTypeCountFormsArgs
    examTags?: boolean | DataSourceCountOutputTypeCountExamTagsArgs
    sceneNotes?: boolean | DataSourceCountOutputTypeCountSceneNotesArgs
  }

  // Custom InputTypes
  /**
   * DataSourceCountOutputType without action
   */
  export type DataSourceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSourceCountOutputType
     */
    select?: DataSourceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DataSourceCountOutputType without action
   */
  export type DataSourceCountOutputTypeCountWordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordWhereInput
  }

  /**
   * DataSourceCountOutputType without action
   */
  export type DataSourceCountOutputTypeCountSensesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSenseWhereInput
  }

  /**
   * DataSourceCountOutputType without action
   */
  export type DataSourceCountOutputTypeCountFormsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordFormWhereInput
  }

  /**
   * DataSourceCountOutputType without action
   */
  export type DataSourceCountOutputTypeCountExamTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordExamTagWhereInput
  }

  /**
   * DataSourceCountOutputType without action
   */
  export type DataSourceCountOutputTypeCountSceneNotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SceneCategoryWhereInput
  }


  /**
   * Count Type WordCountOutputType
   */

  export type WordCountOutputType = {
    senses: number
    examTags: number
    sceneLinks: number
    records: number
  }

  export type WordCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    senses?: boolean | WordCountOutputTypeCountSensesArgs
    examTags?: boolean | WordCountOutputTypeCountExamTagsArgs
    sceneLinks?: boolean | WordCountOutputTypeCountSceneLinksArgs
    records?: boolean | WordCountOutputTypeCountRecordsArgs
  }

  // Custom InputTypes
  /**
   * WordCountOutputType without action
   */
  export type WordCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordCountOutputType
     */
    select?: WordCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WordCountOutputType without action
   */
  export type WordCountOutputTypeCountSensesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSenseWhereInput
  }

  /**
   * WordCountOutputType without action
   */
  export type WordCountOutputTypeCountExamTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordExamTagWhereInput
  }

  /**
   * WordCountOutputType without action
   */
  export type WordCountOutputTypeCountSceneLinksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSceneRelationWhereInput
  }

  /**
   * WordCountOutputType without action
   */
  export type WordCountOutputTypeCountRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LearningRecordWhereInput
  }


  /**
   * Count Type WordSenseCountOutputType
   */

  export type WordSenseCountOutputType = {
    sceneLinks: number
    records: number
  }

  export type WordSenseCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sceneLinks?: boolean | WordSenseCountOutputTypeCountSceneLinksArgs
    records?: boolean | WordSenseCountOutputTypeCountRecordsArgs
  }

  // Custom InputTypes
  /**
   * WordSenseCountOutputType without action
   */
  export type WordSenseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSenseCountOutputType
     */
    select?: WordSenseCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WordSenseCountOutputType without action
   */
  export type WordSenseCountOutputTypeCountSceneLinksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSceneRelationWhereInput
  }

  /**
   * WordSenseCountOutputType without action
   */
  export type WordSenseCountOutputTypeCountRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LearningRecordWhereInput
  }


  /**
   * Count Type ExamCategoryCountOutputType
   */

  export type ExamCategoryCountOutputType = {
    tags: number
  }

  export type ExamCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tags?: boolean | ExamCategoryCountOutputTypeCountTagsArgs
  }

  // Custom InputTypes
  /**
   * ExamCategoryCountOutputType without action
   */
  export type ExamCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategoryCountOutputType
     */
    select?: ExamCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ExamCategoryCountOutputType without action
   */
  export type ExamCategoryCountOutputTypeCountTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordExamTagWhereInput
  }


  /**
   * Count Type SceneCategoryCountOutputType
   */

  export type SceneCategoryCountOutputType = {
    words: number
    logs: number
  }

  export type SceneCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    words?: boolean | SceneCategoryCountOutputTypeCountWordsArgs
    logs?: boolean | SceneCategoryCountOutputTypeCountLogsArgs
  }

  // Custom InputTypes
  /**
   * SceneCategoryCountOutputType without action
   */
  export type SceneCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategoryCountOutputType
     */
    select?: SceneCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SceneCategoryCountOutputType without action
   */
  export type SceneCategoryCountOutputTypeCountWordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSceneRelationWhereInput
  }

  /**
   * SceneCategoryCountOutputType without action
   */
  export type SceneCategoryCountOutputTypeCountLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecommendationLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model DataSource
   */

  export type AggregateDataSource = {
    _count: DataSourceCountAggregateOutputType | null
    _min: DataSourceMinAggregateOutputType | null
    _max: DataSourceMaxAggregateOutputType | null
  }

  export type DataSourceMinAggregateOutputType = {
    id: string | null
    name: string | null
    repoUrl: string | null
    version: string | null
    license: string | null
    licenseUrl: string | null
    originalAuthor: string | null
    dataOrigin: string | null
    commercialStatus: string | null
    attribution: string | null
    fieldsUsed: string | null
    importedAt: Date | null
    notes: string | null
  }

  export type DataSourceMaxAggregateOutputType = {
    id: string | null
    name: string | null
    repoUrl: string | null
    version: string | null
    license: string | null
    licenseUrl: string | null
    originalAuthor: string | null
    dataOrigin: string | null
    commercialStatus: string | null
    attribution: string | null
    fieldsUsed: string | null
    importedAt: Date | null
    notes: string | null
  }

  export type DataSourceCountAggregateOutputType = {
    id: number
    name: number
    repoUrl: number
    version: number
    license: number
    licenseUrl: number
    originalAuthor: number
    dataOrigin: number
    commercialStatus: number
    attribution: number
    fieldsUsed: number
    importedAt: number
    notes: number
    _all: number
  }


  export type DataSourceMinAggregateInputType = {
    id?: true
    name?: true
    repoUrl?: true
    version?: true
    license?: true
    licenseUrl?: true
    originalAuthor?: true
    dataOrigin?: true
    commercialStatus?: true
    attribution?: true
    fieldsUsed?: true
    importedAt?: true
    notes?: true
  }

  export type DataSourceMaxAggregateInputType = {
    id?: true
    name?: true
    repoUrl?: true
    version?: true
    license?: true
    licenseUrl?: true
    originalAuthor?: true
    dataOrigin?: true
    commercialStatus?: true
    attribution?: true
    fieldsUsed?: true
    importedAt?: true
    notes?: true
  }

  export type DataSourceCountAggregateInputType = {
    id?: true
    name?: true
    repoUrl?: true
    version?: true
    license?: true
    licenseUrl?: true
    originalAuthor?: true
    dataOrigin?: true
    commercialStatus?: true
    attribution?: true
    fieldsUsed?: true
    importedAt?: true
    notes?: true
    _all?: true
  }

  export type DataSourceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DataSource to aggregate.
     */
    where?: DataSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataSources to fetch.
     */
    orderBy?: DataSourceOrderByWithRelationInput | DataSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DataSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DataSources
    **/
    _count?: true | DataSourceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DataSourceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DataSourceMaxAggregateInputType
  }

  export type GetDataSourceAggregateType<T extends DataSourceAggregateArgs> = {
        [P in keyof T & keyof AggregateDataSource]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDataSource[P]>
      : GetScalarType<T[P], AggregateDataSource[P]>
  }




  export type DataSourceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DataSourceWhereInput
    orderBy?: DataSourceOrderByWithAggregationInput | DataSourceOrderByWithAggregationInput[]
    by: DataSourceScalarFieldEnum[] | DataSourceScalarFieldEnum
    having?: DataSourceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DataSourceCountAggregateInputType | true
    _min?: DataSourceMinAggregateInputType
    _max?: DataSourceMaxAggregateInputType
  }

  export type DataSourceGroupByOutputType = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt: Date
    notes: string | null
    _count: DataSourceCountAggregateOutputType | null
    _min: DataSourceMinAggregateOutputType | null
    _max: DataSourceMaxAggregateOutputType | null
  }

  type GetDataSourceGroupByPayload<T extends DataSourceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DataSourceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DataSourceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DataSourceGroupByOutputType[P]>
            : GetScalarType<T[P], DataSourceGroupByOutputType[P]>
        }
      >
    >


  export type DataSourceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    repoUrl?: boolean
    version?: boolean
    license?: boolean
    licenseUrl?: boolean
    originalAuthor?: boolean
    dataOrigin?: boolean
    commercialStatus?: boolean
    attribution?: boolean
    fieldsUsed?: boolean
    importedAt?: boolean
    notes?: boolean
    words?: boolean | DataSource$wordsArgs<ExtArgs>
    senses?: boolean | DataSource$sensesArgs<ExtArgs>
    forms?: boolean | DataSource$formsArgs<ExtArgs>
    examTags?: boolean | DataSource$examTagsArgs<ExtArgs>
    sceneNotes?: boolean | DataSource$sceneNotesArgs<ExtArgs>
    _count?: boolean | DataSourceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dataSource"]>

  export type DataSourceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    repoUrl?: boolean
    version?: boolean
    license?: boolean
    licenseUrl?: boolean
    originalAuthor?: boolean
    dataOrigin?: boolean
    commercialStatus?: boolean
    attribution?: boolean
    fieldsUsed?: boolean
    importedAt?: boolean
    notes?: boolean
  }, ExtArgs["result"]["dataSource"]>

  export type DataSourceSelectScalar = {
    id?: boolean
    name?: boolean
    repoUrl?: boolean
    version?: boolean
    license?: boolean
    licenseUrl?: boolean
    originalAuthor?: boolean
    dataOrigin?: boolean
    commercialStatus?: boolean
    attribution?: boolean
    fieldsUsed?: boolean
    importedAt?: boolean
    notes?: boolean
  }

  export type DataSourceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    words?: boolean | DataSource$wordsArgs<ExtArgs>
    senses?: boolean | DataSource$sensesArgs<ExtArgs>
    forms?: boolean | DataSource$formsArgs<ExtArgs>
    examTags?: boolean | DataSource$examTagsArgs<ExtArgs>
    sceneNotes?: boolean | DataSource$sceneNotesArgs<ExtArgs>
    _count?: boolean | DataSourceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DataSourceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $DataSourcePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DataSource"
    objects: {
      words: Prisma.$WordPayload<ExtArgs>[]
      senses: Prisma.$WordSensePayload<ExtArgs>[]
      forms: Prisma.$WordFormPayload<ExtArgs>[]
      examTags: Prisma.$WordExamTagPayload<ExtArgs>[]
      sceneNotes: Prisma.$SceneCategoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      repoUrl: string
      version: string
      license: string
      licenseUrl: string | null
      originalAuthor: string
      dataOrigin: string
      commercialStatus: string
      attribution: string
      fieldsUsed: string
      importedAt: Date
      notes: string | null
    }, ExtArgs["result"]["dataSource"]>
    composites: {}
  }

  type DataSourceGetPayload<S extends boolean | null | undefined | DataSourceDefaultArgs> = $Result.GetResult<Prisma.$DataSourcePayload, S>

  type DataSourceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<DataSourceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: DataSourceCountAggregateInputType | true
    }

  export interface DataSourceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DataSource'], meta: { name: 'DataSource' } }
    /**
     * Find zero or one DataSource that matches the filter.
     * @param {DataSourceFindUniqueArgs} args - Arguments to find a DataSource
     * @example
     * // Get one DataSource
     * const dataSource = await prisma.dataSource.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DataSourceFindUniqueArgs>(args: SelectSubset<T, DataSourceFindUniqueArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one DataSource that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {DataSourceFindUniqueOrThrowArgs} args - Arguments to find a DataSource
     * @example
     * // Get one DataSource
     * const dataSource = await prisma.dataSource.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DataSourceFindUniqueOrThrowArgs>(args: SelectSubset<T, DataSourceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first DataSource that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceFindFirstArgs} args - Arguments to find a DataSource
     * @example
     * // Get one DataSource
     * const dataSource = await prisma.dataSource.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DataSourceFindFirstArgs>(args?: SelectSubset<T, DataSourceFindFirstArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first DataSource that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceFindFirstOrThrowArgs} args - Arguments to find a DataSource
     * @example
     * // Get one DataSource
     * const dataSource = await prisma.dataSource.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DataSourceFindFirstOrThrowArgs>(args?: SelectSubset<T, DataSourceFindFirstOrThrowArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more DataSources that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DataSources
     * const dataSources = await prisma.dataSource.findMany()
     * 
     * // Get first 10 DataSources
     * const dataSources = await prisma.dataSource.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const dataSourceWithIdOnly = await prisma.dataSource.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DataSourceFindManyArgs>(args?: SelectSubset<T, DataSourceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a DataSource.
     * @param {DataSourceCreateArgs} args - Arguments to create a DataSource.
     * @example
     * // Create one DataSource
     * const DataSource = await prisma.dataSource.create({
     *   data: {
     *     // ... data to create a DataSource
     *   }
     * })
     * 
     */
    create<T extends DataSourceCreateArgs>(args: SelectSubset<T, DataSourceCreateArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many DataSources.
     * @param {DataSourceCreateManyArgs} args - Arguments to create many DataSources.
     * @example
     * // Create many DataSources
     * const dataSource = await prisma.dataSource.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DataSourceCreateManyArgs>(args?: SelectSubset<T, DataSourceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DataSources and returns the data saved in the database.
     * @param {DataSourceCreateManyAndReturnArgs} args - Arguments to create many DataSources.
     * @example
     * // Create many DataSources
     * const dataSource = await prisma.dataSource.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DataSources and only return the `id`
     * const dataSourceWithIdOnly = await prisma.dataSource.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DataSourceCreateManyAndReturnArgs>(args?: SelectSubset<T, DataSourceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a DataSource.
     * @param {DataSourceDeleteArgs} args - Arguments to delete one DataSource.
     * @example
     * // Delete one DataSource
     * const DataSource = await prisma.dataSource.delete({
     *   where: {
     *     // ... filter to delete one DataSource
     *   }
     * })
     * 
     */
    delete<T extends DataSourceDeleteArgs>(args: SelectSubset<T, DataSourceDeleteArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one DataSource.
     * @param {DataSourceUpdateArgs} args - Arguments to update one DataSource.
     * @example
     * // Update one DataSource
     * const dataSource = await prisma.dataSource.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DataSourceUpdateArgs>(args: SelectSubset<T, DataSourceUpdateArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more DataSources.
     * @param {DataSourceDeleteManyArgs} args - Arguments to filter DataSources to delete.
     * @example
     * // Delete a few DataSources
     * const { count } = await prisma.dataSource.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DataSourceDeleteManyArgs>(args?: SelectSubset<T, DataSourceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DataSources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DataSources
     * const dataSource = await prisma.dataSource.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DataSourceUpdateManyArgs>(args: SelectSubset<T, DataSourceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DataSource.
     * @param {DataSourceUpsertArgs} args - Arguments to update or create a DataSource.
     * @example
     * // Update or create a DataSource
     * const dataSource = await prisma.dataSource.upsert({
     *   create: {
     *     // ... data to create a DataSource
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DataSource we want to update
     *   }
     * })
     */
    upsert<T extends DataSourceUpsertArgs>(args: SelectSubset<T, DataSourceUpsertArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of DataSources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceCountArgs} args - Arguments to filter DataSources to count.
     * @example
     * // Count the number of DataSources
     * const count = await prisma.dataSource.count({
     *   where: {
     *     // ... the filter for the DataSources we want to count
     *   }
     * })
    **/
    count<T extends DataSourceCountArgs>(
      args?: Subset<T, DataSourceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DataSourceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DataSource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DataSourceAggregateArgs>(args: Subset<T, DataSourceAggregateArgs>): Prisma.PrismaPromise<GetDataSourceAggregateType<T>>

    /**
     * Group by DataSource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataSourceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DataSourceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DataSourceGroupByArgs['orderBy'] }
        : { orderBy?: DataSourceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DataSourceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDataSourceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DataSource model
   */
  readonly fields: DataSourceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DataSource.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DataSourceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    words<T extends DataSource$wordsArgs<ExtArgs> = {}>(args?: Subset<T, DataSource$wordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findMany"> | Null>
    senses<T extends DataSource$sensesArgs<ExtArgs> = {}>(args?: Subset<T, DataSource$sensesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findMany"> | Null>
    forms<T extends DataSource$formsArgs<ExtArgs> = {}>(args?: Subset<T, DataSource$formsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findMany"> | Null>
    examTags<T extends DataSource$examTagsArgs<ExtArgs> = {}>(args?: Subset<T, DataSource$examTagsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findMany"> | Null>
    sceneNotes<T extends DataSource$sceneNotesArgs<ExtArgs> = {}>(args?: Subset<T, DataSource$sceneNotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DataSource model
   */ 
  interface DataSourceFieldRefs {
    readonly id: FieldRef<"DataSource", 'String'>
    readonly name: FieldRef<"DataSource", 'String'>
    readonly repoUrl: FieldRef<"DataSource", 'String'>
    readonly version: FieldRef<"DataSource", 'String'>
    readonly license: FieldRef<"DataSource", 'String'>
    readonly licenseUrl: FieldRef<"DataSource", 'String'>
    readonly originalAuthor: FieldRef<"DataSource", 'String'>
    readonly dataOrigin: FieldRef<"DataSource", 'String'>
    readonly commercialStatus: FieldRef<"DataSource", 'String'>
    readonly attribution: FieldRef<"DataSource", 'String'>
    readonly fieldsUsed: FieldRef<"DataSource", 'String'>
    readonly importedAt: FieldRef<"DataSource", 'DateTime'>
    readonly notes: FieldRef<"DataSource", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DataSource findUnique
   */
  export type DataSourceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * Filter, which DataSource to fetch.
     */
    where: DataSourceWhereUniqueInput
  }

  /**
   * DataSource findUniqueOrThrow
   */
  export type DataSourceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * Filter, which DataSource to fetch.
     */
    where: DataSourceWhereUniqueInput
  }

  /**
   * DataSource findFirst
   */
  export type DataSourceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * Filter, which DataSource to fetch.
     */
    where?: DataSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataSources to fetch.
     */
    orderBy?: DataSourceOrderByWithRelationInput | DataSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DataSources.
     */
    cursor?: DataSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DataSources.
     */
    distinct?: DataSourceScalarFieldEnum | DataSourceScalarFieldEnum[]
  }

  /**
   * DataSource findFirstOrThrow
   */
  export type DataSourceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * Filter, which DataSource to fetch.
     */
    where?: DataSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataSources to fetch.
     */
    orderBy?: DataSourceOrderByWithRelationInput | DataSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DataSources.
     */
    cursor?: DataSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DataSources.
     */
    distinct?: DataSourceScalarFieldEnum | DataSourceScalarFieldEnum[]
  }

  /**
   * DataSource findMany
   */
  export type DataSourceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * Filter, which DataSources to fetch.
     */
    where?: DataSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataSources to fetch.
     */
    orderBy?: DataSourceOrderByWithRelationInput | DataSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DataSources.
     */
    cursor?: DataSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataSources.
     */
    skip?: number
    distinct?: DataSourceScalarFieldEnum | DataSourceScalarFieldEnum[]
  }

  /**
   * DataSource create
   */
  export type DataSourceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * The data needed to create a DataSource.
     */
    data: XOR<DataSourceCreateInput, DataSourceUncheckedCreateInput>
  }

  /**
   * DataSource createMany
   */
  export type DataSourceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DataSources.
     */
    data: DataSourceCreateManyInput | DataSourceCreateManyInput[]
  }

  /**
   * DataSource createManyAndReturn
   */
  export type DataSourceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many DataSources.
     */
    data: DataSourceCreateManyInput | DataSourceCreateManyInput[]
  }

  /**
   * DataSource update
   */
  export type DataSourceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * The data needed to update a DataSource.
     */
    data: XOR<DataSourceUpdateInput, DataSourceUncheckedUpdateInput>
    /**
     * Choose, which DataSource to update.
     */
    where: DataSourceWhereUniqueInput
  }

  /**
   * DataSource updateMany
   */
  export type DataSourceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DataSources.
     */
    data: XOR<DataSourceUpdateManyMutationInput, DataSourceUncheckedUpdateManyInput>
    /**
     * Filter which DataSources to update
     */
    where?: DataSourceWhereInput
  }

  /**
   * DataSource upsert
   */
  export type DataSourceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * The filter to search for the DataSource to update in case it exists.
     */
    where: DataSourceWhereUniqueInput
    /**
     * In case the DataSource found by the `where` argument doesn't exist, create a new DataSource with this data.
     */
    create: XOR<DataSourceCreateInput, DataSourceUncheckedCreateInput>
    /**
     * In case the DataSource was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DataSourceUpdateInput, DataSourceUncheckedUpdateInput>
  }

  /**
   * DataSource delete
   */
  export type DataSourceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    /**
     * Filter which DataSource to delete.
     */
    where: DataSourceWhereUniqueInput
  }

  /**
   * DataSource deleteMany
   */
  export type DataSourceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DataSources to delete
     */
    where?: DataSourceWhereInput
  }

  /**
   * DataSource.words
   */
  export type DataSource$wordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    where?: WordWhereInput
    orderBy?: WordOrderByWithRelationInput | WordOrderByWithRelationInput[]
    cursor?: WordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordScalarFieldEnum | WordScalarFieldEnum[]
  }

  /**
   * DataSource.senses
   */
  export type DataSource$sensesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    where?: WordSenseWhereInput
    orderBy?: WordSenseOrderByWithRelationInput | WordSenseOrderByWithRelationInput[]
    cursor?: WordSenseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordSenseScalarFieldEnum | WordSenseScalarFieldEnum[]
  }

  /**
   * DataSource.forms
   */
  export type DataSource$formsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    where?: WordFormWhereInput
    orderBy?: WordFormOrderByWithRelationInput | WordFormOrderByWithRelationInput[]
    cursor?: WordFormWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordFormScalarFieldEnum | WordFormScalarFieldEnum[]
  }

  /**
   * DataSource.examTags
   */
  export type DataSource$examTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    where?: WordExamTagWhereInput
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    cursor?: WordExamTagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordExamTagScalarFieldEnum | WordExamTagScalarFieldEnum[]
  }

  /**
   * DataSource.sceneNotes
   */
  export type DataSource$sceneNotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    where?: SceneCategoryWhereInput
    orderBy?: SceneCategoryOrderByWithRelationInput | SceneCategoryOrderByWithRelationInput[]
    cursor?: SceneCategoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SceneCategoryScalarFieldEnum | SceneCategoryScalarFieldEnum[]
  }

  /**
   * DataSource without action
   */
  export type DataSourceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
  }


  /**
   * Model Word
   */

  export type AggregateWord = {
    _count: WordCountAggregateOutputType | null
    _avg: WordAvgAggregateOutputType | null
    _sum: WordSumAggregateOutputType | null
    _min: WordMinAggregateOutputType | null
    _max: WordMaxAggregateOutputType | null
  }

  export type WordAvgAggregateOutputType = {
    frequency: number | null
    difficulty: number | null
  }

  export type WordSumAggregateOutputType = {
    frequency: number | null
    difficulty: number | null
  }

  export type WordMinAggregateOutputType = {
    id: string | null
    word: string | null
    lemma: string | null
    phoneticUk: string | null
    phoneticUs: string | null
    frequency: number | null
    frequencySource: string | null
    difficulty: number | null
    posList: string | null
    transRaw: string | null
    defRaw: string | null
    sourceId: string | null
    reviewStatus: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WordMaxAggregateOutputType = {
    id: string | null
    word: string | null
    lemma: string | null
    phoneticUk: string | null
    phoneticUs: string | null
    frequency: number | null
    frequencySource: string | null
    difficulty: number | null
    posList: string | null
    transRaw: string | null
    defRaw: string | null
    sourceId: string | null
    reviewStatus: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WordCountAggregateOutputType = {
    id: number
    word: number
    lemma: number
    phoneticUk: number
    phoneticUs: number
    frequency: number
    frequencySource: number
    difficulty: number
    posList: number
    transRaw: number
    defRaw: number
    sourceId: number
    reviewStatus: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WordAvgAggregateInputType = {
    frequency?: true
    difficulty?: true
  }

  export type WordSumAggregateInputType = {
    frequency?: true
    difficulty?: true
  }

  export type WordMinAggregateInputType = {
    id?: true
    word?: true
    lemma?: true
    phoneticUk?: true
    phoneticUs?: true
    frequency?: true
    frequencySource?: true
    difficulty?: true
    posList?: true
    transRaw?: true
    defRaw?: true
    sourceId?: true
    reviewStatus?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WordMaxAggregateInputType = {
    id?: true
    word?: true
    lemma?: true
    phoneticUk?: true
    phoneticUs?: true
    frequency?: true
    frequencySource?: true
    difficulty?: true
    posList?: true
    transRaw?: true
    defRaw?: true
    sourceId?: true
    reviewStatus?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WordCountAggregateInputType = {
    id?: true
    word?: true
    lemma?: true
    phoneticUk?: true
    phoneticUs?: true
    frequency?: true
    frequencySource?: true
    difficulty?: true
    posList?: true
    transRaw?: true
    defRaw?: true
    sourceId?: true
    reviewStatus?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Word to aggregate.
     */
    where?: WordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Words to fetch.
     */
    orderBy?: WordOrderByWithRelationInput | WordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Words from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Words.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Words
    **/
    _count?: true | WordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WordMaxAggregateInputType
  }

  export type GetWordAggregateType<T extends WordAggregateArgs> = {
        [P in keyof T & keyof AggregateWord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWord[P]>
      : GetScalarType<T[P], AggregateWord[P]>
  }




  export type WordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordWhereInput
    orderBy?: WordOrderByWithAggregationInput | WordOrderByWithAggregationInput[]
    by: WordScalarFieldEnum[] | WordScalarFieldEnum
    having?: WordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WordCountAggregateInputType | true
    _avg?: WordAvgAggregateInputType
    _sum?: WordSumAggregateInputType
    _min?: WordMinAggregateInputType
    _max?: WordMaxAggregateInputType
  }

  export type WordGroupByOutputType = {
    id: string
    word: string
    lemma: string
    phoneticUk: string | null
    phoneticUs: string | null
    frequency: number | null
    frequencySource: string | null
    difficulty: number | null
    posList: string
    transRaw: string | null
    defRaw: string | null
    sourceId: string
    reviewStatus: string
    createdAt: Date
    updatedAt: Date
    _count: WordCountAggregateOutputType | null
    _avg: WordAvgAggregateOutputType | null
    _sum: WordSumAggregateOutputType | null
    _min: WordMinAggregateOutputType | null
    _max: WordMaxAggregateOutputType | null
  }

  type GetWordGroupByPayload<T extends WordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WordGroupByOutputType[P]>
            : GetScalarType<T[P], WordGroupByOutputType[P]>
        }
      >
    >


  export type WordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    word?: boolean
    lemma?: boolean
    phoneticUk?: boolean
    phoneticUs?: boolean
    frequency?: boolean
    frequencySource?: boolean
    difficulty?: boolean
    posList?: boolean
    transRaw?: boolean
    defRaw?: boolean
    sourceId?: boolean
    reviewStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
    senses?: boolean | Word$sensesArgs<ExtArgs>
    form?: boolean | Word$formArgs<ExtArgs>
    examTags?: boolean | Word$examTagsArgs<ExtArgs>
    sceneLinks?: boolean | Word$sceneLinksArgs<ExtArgs>
    records?: boolean | Word$recordsArgs<ExtArgs>
    _count?: boolean | WordCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["word"]>

  export type WordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    word?: boolean
    lemma?: boolean
    phoneticUk?: boolean
    phoneticUs?: boolean
    frequency?: boolean
    frequencySource?: boolean
    difficulty?: boolean
    posList?: boolean
    transRaw?: boolean
    defRaw?: boolean
    sourceId?: boolean
    reviewStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["word"]>

  export type WordSelectScalar = {
    id?: boolean
    word?: boolean
    lemma?: boolean
    phoneticUk?: boolean
    phoneticUs?: boolean
    frequency?: boolean
    frequencySource?: boolean
    difficulty?: boolean
    posList?: boolean
    transRaw?: boolean
    defRaw?: boolean
    sourceId?: boolean
    reviewStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
    senses?: boolean | Word$sensesArgs<ExtArgs>
    form?: boolean | Word$formArgs<ExtArgs>
    examTags?: boolean | Word$examTagsArgs<ExtArgs>
    sceneLinks?: boolean | Word$sceneLinksArgs<ExtArgs>
    records?: boolean | Word$recordsArgs<ExtArgs>
    _count?: boolean | WordCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }

  export type $WordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Word"
    objects: {
      source: Prisma.$DataSourcePayload<ExtArgs>
      senses: Prisma.$WordSensePayload<ExtArgs>[]
      form: Prisma.$WordFormPayload<ExtArgs> | null
      examTags: Prisma.$WordExamTagPayload<ExtArgs>[]
      sceneLinks: Prisma.$WordSceneRelationPayload<ExtArgs>[]
      records: Prisma.$LearningRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      word: string
      lemma: string
      phoneticUk: string | null
      phoneticUs: string | null
      frequency: number | null
      frequencySource: string | null
      difficulty: number | null
      posList: string
      transRaw: string | null
      defRaw: string | null
      sourceId: string
      reviewStatus: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["word"]>
    composites: {}
  }

  type WordGetPayload<S extends boolean | null | undefined | WordDefaultArgs> = $Result.GetResult<Prisma.$WordPayload, S>

  type WordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WordCountAggregateInputType | true
    }

  export interface WordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Word'], meta: { name: 'Word' } }
    /**
     * Find zero or one Word that matches the filter.
     * @param {WordFindUniqueArgs} args - Arguments to find a Word
     * @example
     * // Get one Word
     * const word = await prisma.word.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WordFindUniqueArgs>(args: SelectSubset<T, WordFindUniqueArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Word that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WordFindUniqueOrThrowArgs} args - Arguments to find a Word
     * @example
     * // Get one Word
     * const word = await prisma.word.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WordFindUniqueOrThrowArgs>(args: SelectSubset<T, WordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Word that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFindFirstArgs} args - Arguments to find a Word
     * @example
     * // Get one Word
     * const word = await prisma.word.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WordFindFirstArgs>(args?: SelectSubset<T, WordFindFirstArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Word that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFindFirstOrThrowArgs} args - Arguments to find a Word
     * @example
     * // Get one Word
     * const word = await prisma.word.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WordFindFirstOrThrowArgs>(args?: SelectSubset<T, WordFindFirstOrThrowArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Words that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Words
     * const words = await prisma.word.findMany()
     * 
     * // Get first 10 Words
     * const words = await prisma.word.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wordWithIdOnly = await prisma.word.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WordFindManyArgs>(args?: SelectSubset<T, WordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Word.
     * @param {WordCreateArgs} args - Arguments to create a Word.
     * @example
     * // Create one Word
     * const Word = await prisma.word.create({
     *   data: {
     *     // ... data to create a Word
     *   }
     * })
     * 
     */
    create<T extends WordCreateArgs>(args: SelectSubset<T, WordCreateArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Words.
     * @param {WordCreateManyArgs} args - Arguments to create many Words.
     * @example
     * // Create many Words
     * const word = await prisma.word.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WordCreateManyArgs>(args?: SelectSubset<T, WordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Words and returns the data saved in the database.
     * @param {WordCreateManyAndReturnArgs} args - Arguments to create many Words.
     * @example
     * // Create many Words
     * const word = await prisma.word.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Words and only return the `id`
     * const wordWithIdOnly = await prisma.word.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WordCreateManyAndReturnArgs>(args?: SelectSubset<T, WordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Word.
     * @param {WordDeleteArgs} args - Arguments to delete one Word.
     * @example
     * // Delete one Word
     * const Word = await prisma.word.delete({
     *   where: {
     *     // ... filter to delete one Word
     *   }
     * })
     * 
     */
    delete<T extends WordDeleteArgs>(args: SelectSubset<T, WordDeleteArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Word.
     * @param {WordUpdateArgs} args - Arguments to update one Word.
     * @example
     * // Update one Word
     * const word = await prisma.word.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WordUpdateArgs>(args: SelectSubset<T, WordUpdateArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Words.
     * @param {WordDeleteManyArgs} args - Arguments to filter Words to delete.
     * @example
     * // Delete a few Words
     * const { count } = await prisma.word.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WordDeleteManyArgs>(args?: SelectSubset<T, WordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Words.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Words
     * const word = await prisma.word.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WordUpdateManyArgs>(args: SelectSubset<T, WordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Word.
     * @param {WordUpsertArgs} args - Arguments to update or create a Word.
     * @example
     * // Update or create a Word
     * const word = await prisma.word.upsert({
     *   create: {
     *     // ... data to create a Word
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Word we want to update
     *   }
     * })
     */
    upsert<T extends WordUpsertArgs>(args: SelectSubset<T, WordUpsertArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Words.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordCountArgs} args - Arguments to filter Words to count.
     * @example
     * // Count the number of Words
     * const count = await prisma.word.count({
     *   where: {
     *     // ... the filter for the Words we want to count
     *   }
     * })
    **/
    count<T extends WordCountArgs>(
      args?: Subset<T, WordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Word.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WordAggregateArgs>(args: Subset<T, WordAggregateArgs>): Prisma.PrismaPromise<GetWordAggregateType<T>>

    /**
     * Group by Word.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WordGroupByArgs['orderBy'] }
        : { orderBy?: WordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Word model
   */
  readonly fields: WordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Word.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    source<T extends DataSourceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DataSourceDefaultArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    senses<T extends Word$sensesArgs<ExtArgs> = {}>(args?: Subset<T, Word$sensesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findMany"> | Null>
    form<T extends Word$formArgs<ExtArgs> = {}>(args?: Subset<T, Word$formArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    examTags<T extends Word$examTagsArgs<ExtArgs> = {}>(args?: Subset<T, Word$examTagsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findMany"> | Null>
    sceneLinks<T extends Word$sceneLinksArgs<ExtArgs> = {}>(args?: Subset<T, Word$sceneLinksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findMany"> | Null>
    records<T extends Word$recordsArgs<ExtArgs> = {}>(args?: Subset<T, Word$recordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Word model
   */ 
  interface WordFieldRefs {
    readonly id: FieldRef<"Word", 'String'>
    readonly word: FieldRef<"Word", 'String'>
    readonly lemma: FieldRef<"Word", 'String'>
    readonly phoneticUk: FieldRef<"Word", 'String'>
    readonly phoneticUs: FieldRef<"Word", 'String'>
    readonly frequency: FieldRef<"Word", 'Int'>
    readonly frequencySource: FieldRef<"Word", 'String'>
    readonly difficulty: FieldRef<"Word", 'Int'>
    readonly posList: FieldRef<"Word", 'String'>
    readonly transRaw: FieldRef<"Word", 'String'>
    readonly defRaw: FieldRef<"Word", 'String'>
    readonly sourceId: FieldRef<"Word", 'String'>
    readonly reviewStatus: FieldRef<"Word", 'String'>
    readonly createdAt: FieldRef<"Word", 'DateTime'>
    readonly updatedAt: FieldRef<"Word", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Word findUnique
   */
  export type WordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * Filter, which Word to fetch.
     */
    where: WordWhereUniqueInput
  }

  /**
   * Word findUniqueOrThrow
   */
  export type WordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * Filter, which Word to fetch.
     */
    where: WordWhereUniqueInput
  }

  /**
   * Word findFirst
   */
  export type WordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * Filter, which Word to fetch.
     */
    where?: WordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Words to fetch.
     */
    orderBy?: WordOrderByWithRelationInput | WordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Words.
     */
    cursor?: WordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Words from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Words.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Words.
     */
    distinct?: WordScalarFieldEnum | WordScalarFieldEnum[]
  }

  /**
   * Word findFirstOrThrow
   */
  export type WordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * Filter, which Word to fetch.
     */
    where?: WordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Words to fetch.
     */
    orderBy?: WordOrderByWithRelationInput | WordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Words.
     */
    cursor?: WordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Words from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Words.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Words.
     */
    distinct?: WordScalarFieldEnum | WordScalarFieldEnum[]
  }

  /**
   * Word findMany
   */
  export type WordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * Filter, which Words to fetch.
     */
    where?: WordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Words to fetch.
     */
    orderBy?: WordOrderByWithRelationInput | WordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Words.
     */
    cursor?: WordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Words from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Words.
     */
    skip?: number
    distinct?: WordScalarFieldEnum | WordScalarFieldEnum[]
  }

  /**
   * Word create
   */
  export type WordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * The data needed to create a Word.
     */
    data: XOR<WordCreateInput, WordUncheckedCreateInput>
  }

  /**
   * Word createMany
   */
  export type WordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Words.
     */
    data: WordCreateManyInput | WordCreateManyInput[]
  }

  /**
   * Word createManyAndReturn
   */
  export type WordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Words.
     */
    data: WordCreateManyInput | WordCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Word update
   */
  export type WordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * The data needed to update a Word.
     */
    data: XOR<WordUpdateInput, WordUncheckedUpdateInput>
    /**
     * Choose, which Word to update.
     */
    where: WordWhereUniqueInput
  }

  /**
   * Word updateMany
   */
  export type WordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Words.
     */
    data: XOR<WordUpdateManyMutationInput, WordUncheckedUpdateManyInput>
    /**
     * Filter which Words to update
     */
    where?: WordWhereInput
  }

  /**
   * Word upsert
   */
  export type WordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * The filter to search for the Word to update in case it exists.
     */
    where: WordWhereUniqueInput
    /**
     * In case the Word found by the `where` argument doesn't exist, create a new Word with this data.
     */
    create: XOR<WordCreateInput, WordUncheckedCreateInput>
    /**
     * In case the Word was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WordUpdateInput, WordUncheckedUpdateInput>
  }

  /**
   * Word delete
   */
  export type WordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
    /**
     * Filter which Word to delete.
     */
    where: WordWhereUniqueInput
  }

  /**
   * Word deleteMany
   */
  export type WordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Words to delete
     */
    where?: WordWhereInput
  }

  /**
   * Word.senses
   */
  export type Word$sensesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    where?: WordSenseWhereInput
    orderBy?: WordSenseOrderByWithRelationInput | WordSenseOrderByWithRelationInput[]
    cursor?: WordSenseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordSenseScalarFieldEnum | WordSenseScalarFieldEnum[]
  }

  /**
   * Word.form
   */
  export type Word$formArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    where?: WordFormWhereInput
  }

  /**
   * Word.examTags
   */
  export type Word$examTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    where?: WordExamTagWhereInput
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    cursor?: WordExamTagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordExamTagScalarFieldEnum | WordExamTagScalarFieldEnum[]
  }

  /**
   * Word.sceneLinks
   */
  export type Word$sceneLinksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    where?: WordSceneRelationWhereInput
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    cursor?: WordSceneRelationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordSceneRelationScalarFieldEnum | WordSceneRelationScalarFieldEnum[]
  }

  /**
   * Word.records
   */
  export type Word$recordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    where?: LearningRecordWhereInput
    orderBy?: LearningRecordOrderByWithRelationInput | LearningRecordOrderByWithRelationInput[]
    cursor?: LearningRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LearningRecordScalarFieldEnum | LearningRecordScalarFieldEnum[]
  }

  /**
   * Word without action
   */
  export type WordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Word
     */
    select?: WordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordInclude<ExtArgs> | null
  }


  /**
   * Model WordSense
   */

  export type AggregateWordSense = {
    _count: WordSenseCountAggregateOutputType | null
    _avg: WordSenseAvgAggregateOutputType | null
    _sum: WordSenseSumAggregateOutputType | null
    _min: WordSenseMinAggregateOutputType | null
    _max: WordSenseMaxAggregateOutputType | null
  }

  export type WordSenseAvgAggregateOutputType = {
    senseRank: number | null
  }

  export type WordSenseSumAggregateOutputType = {
    senseRank: number | null
  }

  export type WordSenseMinAggregateOutputType = {
    id: string | null
    wordId: string | null
    pos: string | null
    definitionEn: string | null
    glossZh: string | null
    senseType: string | null
    senseRank: number | null
    relations: string | null
    synsetId: string | null
    lexFile: string | null
    examples: string | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type WordSenseMaxAggregateOutputType = {
    id: string | null
    wordId: string | null
    pos: string | null
    definitionEn: string | null
    glossZh: string | null
    senseType: string | null
    senseRank: number | null
    relations: string | null
    synsetId: string | null
    lexFile: string | null
    examples: string | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type WordSenseCountAggregateOutputType = {
    id: number
    wordId: number
    pos: number
    definitionEn: number
    glossZh: number
    senseType: number
    senseRank: number
    relations: number
    synsetId: number
    lexFile: number
    examples: number
    sourceId: number
    createdAt: number
    _all: number
  }


  export type WordSenseAvgAggregateInputType = {
    senseRank?: true
  }

  export type WordSenseSumAggregateInputType = {
    senseRank?: true
  }

  export type WordSenseMinAggregateInputType = {
    id?: true
    wordId?: true
    pos?: true
    definitionEn?: true
    glossZh?: true
    senseType?: true
    senseRank?: true
    relations?: true
    synsetId?: true
    lexFile?: true
    examples?: true
    sourceId?: true
    createdAt?: true
  }

  export type WordSenseMaxAggregateInputType = {
    id?: true
    wordId?: true
    pos?: true
    definitionEn?: true
    glossZh?: true
    senseType?: true
    senseRank?: true
    relations?: true
    synsetId?: true
    lexFile?: true
    examples?: true
    sourceId?: true
    createdAt?: true
  }

  export type WordSenseCountAggregateInputType = {
    id?: true
    wordId?: true
    pos?: true
    definitionEn?: true
    glossZh?: true
    senseType?: true
    senseRank?: true
    relations?: true
    synsetId?: true
    lexFile?: true
    examples?: true
    sourceId?: true
    createdAt?: true
    _all?: true
  }

  export type WordSenseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordSense to aggregate.
     */
    where?: WordSenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSenses to fetch.
     */
    orderBy?: WordSenseOrderByWithRelationInput | WordSenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WordSenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSenses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WordSenses
    **/
    _count?: true | WordSenseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WordSenseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WordSenseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WordSenseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WordSenseMaxAggregateInputType
  }

  export type GetWordSenseAggregateType<T extends WordSenseAggregateArgs> = {
        [P in keyof T & keyof AggregateWordSense]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWordSense[P]>
      : GetScalarType<T[P], AggregateWordSense[P]>
  }




  export type WordSenseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSenseWhereInput
    orderBy?: WordSenseOrderByWithAggregationInput | WordSenseOrderByWithAggregationInput[]
    by: WordSenseScalarFieldEnum[] | WordSenseScalarFieldEnum
    having?: WordSenseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WordSenseCountAggregateInputType | true
    _avg?: WordSenseAvgAggregateInputType
    _sum?: WordSenseSumAggregateInputType
    _min?: WordSenseMinAggregateInputType
    _max?: WordSenseMaxAggregateInputType
  }

  export type WordSenseGroupByOutputType = {
    id: string
    wordId: string
    pos: string
    definitionEn: string | null
    glossZh: string | null
    senseType: string
    senseRank: number
    relations: string | null
    synsetId: string | null
    lexFile: string | null
    examples: string | null
    sourceId: string
    createdAt: Date
    _count: WordSenseCountAggregateOutputType | null
    _avg: WordSenseAvgAggregateOutputType | null
    _sum: WordSenseSumAggregateOutputType | null
    _min: WordSenseMinAggregateOutputType | null
    _max: WordSenseMaxAggregateOutputType | null
  }

  type GetWordSenseGroupByPayload<T extends WordSenseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WordSenseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WordSenseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WordSenseGroupByOutputType[P]>
            : GetScalarType<T[P], WordSenseGroupByOutputType[P]>
        }
      >
    >


  export type WordSenseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    pos?: boolean
    definitionEn?: boolean
    glossZh?: boolean
    senseType?: boolean
    senseRank?: boolean
    relations?: boolean
    synsetId?: boolean
    lexFile?: boolean
    examples?: boolean
    sourceId?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
    sceneLinks?: boolean | WordSense$sceneLinksArgs<ExtArgs>
    records?: boolean | WordSense$recordsArgs<ExtArgs>
    _count?: boolean | WordSenseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordSense"]>

  export type WordSenseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    pos?: boolean
    definitionEn?: boolean
    glossZh?: boolean
    senseType?: boolean
    senseRank?: boolean
    relations?: boolean
    synsetId?: boolean
    lexFile?: boolean
    examples?: boolean
    sourceId?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordSense"]>

  export type WordSenseSelectScalar = {
    id?: boolean
    wordId?: boolean
    pos?: boolean
    definitionEn?: boolean
    glossZh?: boolean
    senseType?: boolean
    senseRank?: boolean
    relations?: boolean
    synsetId?: boolean
    lexFile?: boolean
    examples?: boolean
    sourceId?: boolean
    createdAt?: boolean
  }

  export type WordSenseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
    sceneLinks?: boolean | WordSense$sceneLinksArgs<ExtArgs>
    records?: boolean | WordSense$recordsArgs<ExtArgs>
    _count?: boolean | WordSenseCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WordSenseIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }

  export type $WordSensePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WordSense"
    objects: {
      word: Prisma.$WordPayload<ExtArgs>
      source: Prisma.$DataSourcePayload<ExtArgs>
      sceneLinks: Prisma.$WordSceneRelationPayload<ExtArgs>[]
      records: Prisma.$LearningRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      wordId: string
      pos: string
      definitionEn: string | null
      glossZh: string | null
      senseType: string
      senseRank: number
      relations: string | null
      synsetId: string | null
      lexFile: string | null
      examples: string | null
      sourceId: string
      createdAt: Date
    }, ExtArgs["result"]["wordSense"]>
    composites: {}
  }

  type WordSenseGetPayload<S extends boolean | null | undefined | WordSenseDefaultArgs> = $Result.GetResult<Prisma.$WordSensePayload, S>

  type WordSenseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WordSenseFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WordSenseCountAggregateInputType | true
    }

  export interface WordSenseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WordSense'], meta: { name: 'WordSense' } }
    /**
     * Find zero or one WordSense that matches the filter.
     * @param {WordSenseFindUniqueArgs} args - Arguments to find a WordSense
     * @example
     * // Get one WordSense
     * const wordSense = await prisma.wordSense.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WordSenseFindUniqueArgs>(args: SelectSubset<T, WordSenseFindUniqueArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one WordSense that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WordSenseFindUniqueOrThrowArgs} args - Arguments to find a WordSense
     * @example
     * // Get one WordSense
     * const wordSense = await prisma.wordSense.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WordSenseFindUniqueOrThrowArgs>(args: SelectSubset<T, WordSenseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first WordSense that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseFindFirstArgs} args - Arguments to find a WordSense
     * @example
     * // Get one WordSense
     * const wordSense = await prisma.wordSense.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WordSenseFindFirstArgs>(args?: SelectSubset<T, WordSenseFindFirstArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first WordSense that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseFindFirstOrThrowArgs} args - Arguments to find a WordSense
     * @example
     * // Get one WordSense
     * const wordSense = await prisma.wordSense.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WordSenseFindFirstOrThrowArgs>(args?: SelectSubset<T, WordSenseFindFirstOrThrowArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more WordSenses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WordSenses
     * const wordSenses = await prisma.wordSense.findMany()
     * 
     * // Get first 10 WordSenses
     * const wordSenses = await prisma.wordSense.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wordSenseWithIdOnly = await prisma.wordSense.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WordSenseFindManyArgs>(args?: SelectSubset<T, WordSenseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a WordSense.
     * @param {WordSenseCreateArgs} args - Arguments to create a WordSense.
     * @example
     * // Create one WordSense
     * const WordSense = await prisma.wordSense.create({
     *   data: {
     *     // ... data to create a WordSense
     *   }
     * })
     * 
     */
    create<T extends WordSenseCreateArgs>(args: SelectSubset<T, WordSenseCreateArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many WordSenses.
     * @param {WordSenseCreateManyArgs} args - Arguments to create many WordSenses.
     * @example
     * // Create many WordSenses
     * const wordSense = await prisma.wordSense.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WordSenseCreateManyArgs>(args?: SelectSubset<T, WordSenseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WordSenses and returns the data saved in the database.
     * @param {WordSenseCreateManyAndReturnArgs} args - Arguments to create many WordSenses.
     * @example
     * // Create many WordSenses
     * const wordSense = await prisma.wordSense.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WordSenses and only return the `id`
     * const wordSenseWithIdOnly = await prisma.wordSense.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WordSenseCreateManyAndReturnArgs>(args?: SelectSubset<T, WordSenseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a WordSense.
     * @param {WordSenseDeleteArgs} args - Arguments to delete one WordSense.
     * @example
     * // Delete one WordSense
     * const WordSense = await prisma.wordSense.delete({
     *   where: {
     *     // ... filter to delete one WordSense
     *   }
     * })
     * 
     */
    delete<T extends WordSenseDeleteArgs>(args: SelectSubset<T, WordSenseDeleteArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one WordSense.
     * @param {WordSenseUpdateArgs} args - Arguments to update one WordSense.
     * @example
     * // Update one WordSense
     * const wordSense = await prisma.wordSense.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WordSenseUpdateArgs>(args: SelectSubset<T, WordSenseUpdateArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more WordSenses.
     * @param {WordSenseDeleteManyArgs} args - Arguments to filter WordSenses to delete.
     * @example
     * // Delete a few WordSenses
     * const { count } = await prisma.wordSense.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WordSenseDeleteManyArgs>(args?: SelectSubset<T, WordSenseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WordSenses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WordSenses
     * const wordSense = await prisma.wordSense.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WordSenseUpdateManyArgs>(args: SelectSubset<T, WordSenseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WordSense.
     * @param {WordSenseUpsertArgs} args - Arguments to update or create a WordSense.
     * @example
     * // Update or create a WordSense
     * const wordSense = await prisma.wordSense.upsert({
     *   create: {
     *     // ... data to create a WordSense
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WordSense we want to update
     *   }
     * })
     */
    upsert<T extends WordSenseUpsertArgs>(args: SelectSubset<T, WordSenseUpsertArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of WordSenses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseCountArgs} args - Arguments to filter WordSenses to count.
     * @example
     * // Count the number of WordSenses
     * const count = await prisma.wordSense.count({
     *   where: {
     *     // ... the filter for the WordSenses we want to count
     *   }
     * })
    **/
    count<T extends WordSenseCountArgs>(
      args?: Subset<T, WordSenseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WordSenseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WordSense.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WordSenseAggregateArgs>(args: Subset<T, WordSenseAggregateArgs>): Prisma.PrismaPromise<GetWordSenseAggregateType<T>>

    /**
     * Group by WordSense.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSenseGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WordSenseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WordSenseGroupByArgs['orderBy'] }
        : { orderBy?: WordSenseGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WordSenseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWordSenseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WordSense model
   */
  readonly fields: WordSenseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WordSense.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WordSenseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    word<T extends WordDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WordDefaultArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    source<T extends DataSourceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DataSourceDefaultArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    sceneLinks<T extends WordSense$sceneLinksArgs<ExtArgs> = {}>(args?: Subset<T, WordSense$sceneLinksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findMany"> | Null>
    records<T extends WordSense$recordsArgs<ExtArgs> = {}>(args?: Subset<T, WordSense$recordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WordSense model
   */ 
  interface WordSenseFieldRefs {
    readonly id: FieldRef<"WordSense", 'String'>
    readonly wordId: FieldRef<"WordSense", 'String'>
    readonly pos: FieldRef<"WordSense", 'String'>
    readonly definitionEn: FieldRef<"WordSense", 'String'>
    readonly glossZh: FieldRef<"WordSense", 'String'>
    readonly senseType: FieldRef<"WordSense", 'String'>
    readonly senseRank: FieldRef<"WordSense", 'Int'>
    readonly relations: FieldRef<"WordSense", 'String'>
    readonly synsetId: FieldRef<"WordSense", 'String'>
    readonly lexFile: FieldRef<"WordSense", 'String'>
    readonly examples: FieldRef<"WordSense", 'String'>
    readonly sourceId: FieldRef<"WordSense", 'String'>
    readonly createdAt: FieldRef<"WordSense", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WordSense findUnique
   */
  export type WordSenseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * Filter, which WordSense to fetch.
     */
    where: WordSenseWhereUniqueInput
  }

  /**
   * WordSense findUniqueOrThrow
   */
  export type WordSenseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * Filter, which WordSense to fetch.
     */
    where: WordSenseWhereUniqueInput
  }

  /**
   * WordSense findFirst
   */
  export type WordSenseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * Filter, which WordSense to fetch.
     */
    where?: WordSenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSenses to fetch.
     */
    orderBy?: WordSenseOrderByWithRelationInput | WordSenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordSenses.
     */
    cursor?: WordSenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSenses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordSenses.
     */
    distinct?: WordSenseScalarFieldEnum | WordSenseScalarFieldEnum[]
  }

  /**
   * WordSense findFirstOrThrow
   */
  export type WordSenseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * Filter, which WordSense to fetch.
     */
    where?: WordSenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSenses to fetch.
     */
    orderBy?: WordSenseOrderByWithRelationInput | WordSenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordSenses.
     */
    cursor?: WordSenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSenses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordSenses.
     */
    distinct?: WordSenseScalarFieldEnum | WordSenseScalarFieldEnum[]
  }

  /**
   * WordSense findMany
   */
  export type WordSenseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * Filter, which WordSenses to fetch.
     */
    where?: WordSenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSenses to fetch.
     */
    orderBy?: WordSenseOrderByWithRelationInput | WordSenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WordSenses.
     */
    cursor?: WordSenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSenses.
     */
    skip?: number
    distinct?: WordSenseScalarFieldEnum | WordSenseScalarFieldEnum[]
  }

  /**
   * WordSense create
   */
  export type WordSenseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * The data needed to create a WordSense.
     */
    data: XOR<WordSenseCreateInput, WordSenseUncheckedCreateInput>
  }

  /**
   * WordSense createMany
   */
  export type WordSenseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WordSenses.
     */
    data: WordSenseCreateManyInput | WordSenseCreateManyInput[]
  }

  /**
   * WordSense createManyAndReturn
   */
  export type WordSenseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many WordSenses.
     */
    data: WordSenseCreateManyInput | WordSenseCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WordSense update
   */
  export type WordSenseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * The data needed to update a WordSense.
     */
    data: XOR<WordSenseUpdateInput, WordSenseUncheckedUpdateInput>
    /**
     * Choose, which WordSense to update.
     */
    where: WordSenseWhereUniqueInput
  }

  /**
   * WordSense updateMany
   */
  export type WordSenseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WordSenses.
     */
    data: XOR<WordSenseUpdateManyMutationInput, WordSenseUncheckedUpdateManyInput>
    /**
     * Filter which WordSenses to update
     */
    where?: WordSenseWhereInput
  }

  /**
   * WordSense upsert
   */
  export type WordSenseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * The filter to search for the WordSense to update in case it exists.
     */
    where: WordSenseWhereUniqueInput
    /**
     * In case the WordSense found by the `where` argument doesn't exist, create a new WordSense with this data.
     */
    create: XOR<WordSenseCreateInput, WordSenseUncheckedCreateInput>
    /**
     * In case the WordSense was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WordSenseUpdateInput, WordSenseUncheckedUpdateInput>
  }

  /**
   * WordSense delete
   */
  export type WordSenseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    /**
     * Filter which WordSense to delete.
     */
    where: WordSenseWhereUniqueInput
  }

  /**
   * WordSense deleteMany
   */
  export type WordSenseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordSenses to delete
     */
    where?: WordSenseWhereInput
  }

  /**
   * WordSense.sceneLinks
   */
  export type WordSense$sceneLinksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    where?: WordSceneRelationWhereInput
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    cursor?: WordSceneRelationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordSceneRelationScalarFieldEnum | WordSceneRelationScalarFieldEnum[]
  }

  /**
   * WordSense.records
   */
  export type WordSense$recordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    where?: LearningRecordWhereInput
    orderBy?: LearningRecordOrderByWithRelationInput | LearningRecordOrderByWithRelationInput[]
    cursor?: LearningRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LearningRecordScalarFieldEnum | LearningRecordScalarFieldEnum[]
  }

  /**
   * WordSense without action
   */
  export type WordSenseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
  }


  /**
   * Model WordForm
   */

  export type AggregateWordForm = {
    _count: WordFormCountAggregateOutputType | null
    _min: WordFormMinAggregateOutputType | null
    _max: WordFormMaxAggregateOutputType | null
  }

  export type WordFormMinAggregateOutputType = {
    id: string | null
    wordId: string | null
    past: string | null
    pastParticiple: string | null
    presentParticiple: string | null
    thirdPerson: string | null
    plural: string | null
    comparative: string | null
    superlative: string | null
    other: string | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type WordFormMaxAggregateOutputType = {
    id: string | null
    wordId: string | null
    past: string | null
    pastParticiple: string | null
    presentParticiple: string | null
    thirdPerson: string | null
    plural: string | null
    comparative: string | null
    superlative: string | null
    other: string | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type WordFormCountAggregateOutputType = {
    id: number
    wordId: number
    past: number
    pastParticiple: number
    presentParticiple: number
    thirdPerson: number
    plural: number
    comparative: number
    superlative: number
    other: number
    sourceId: number
    createdAt: number
    _all: number
  }


  export type WordFormMinAggregateInputType = {
    id?: true
    wordId?: true
    past?: true
    pastParticiple?: true
    presentParticiple?: true
    thirdPerson?: true
    plural?: true
    comparative?: true
    superlative?: true
    other?: true
    sourceId?: true
    createdAt?: true
  }

  export type WordFormMaxAggregateInputType = {
    id?: true
    wordId?: true
    past?: true
    pastParticiple?: true
    presentParticiple?: true
    thirdPerson?: true
    plural?: true
    comparative?: true
    superlative?: true
    other?: true
    sourceId?: true
    createdAt?: true
  }

  export type WordFormCountAggregateInputType = {
    id?: true
    wordId?: true
    past?: true
    pastParticiple?: true
    presentParticiple?: true
    thirdPerson?: true
    plural?: true
    comparative?: true
    superlative?: true
    other?: true
    sourceId?: true
    createdAt?: true
    _all?: true
  }

  export type WordFormAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordForm to aggregate.
     */
    where?: WordFormWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordForms to fetch.
     */
    orderBy?: WordFormOrderByWithRelationInput | WordFormOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WordFormWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordForms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordForms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WordForms
    **/
    _count?: true | WordFormCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WordFormMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WordFormMaxAggregateInputType
  }

  export type GetWordFormAggregateType<T extends WordFormAggregateArgs> = {
        [P in keyof T & keyof AggregateWordForm]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWordForm[P]>
      : GetScalarType<T[P], AggregateWordForm[P]>
  }




  export type WordFormGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordFormWhereInput
    orderBy?: WordFormOrderByWithAggregationInput | WordFormOrderByWithAggregationInput[]
    by: WordFormScalarFieldEnum[] | WordFormScalarFieldEnum
    having?: WordFormScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WordFormCountAggregateInputType | true
    _min?: WordFormMinAggregateInputType
    _max?: WordFormMaxAggregateInputType
  }

  export type WordFormGroupByOutputType = {
    id: string
    wordId: string
    past: string | null
    pastParticiple: string | null
    presentParticiple: string | null
    thirdPerson: string | null
    plural: string | null
    comparative: string | null
    superlative: string | null
    other: string | null
    sourceId: string
    createdAt: Date
    _count: WordFormCountAggregateOutputType | null
    _min: WordFormMinAggregateOutputType | null
    _max: WordFormMaxAggregateOutputType | null
  }

  type GetWordFormGroupByPayload<T extends WordFormGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WordFormGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WordFormGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WordFormGroupByOutputType[P]>
            : GetScalarType<T[P], WordFormGroupByOutputType[P]>
        }
      >
    >


  export type WordFormSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    past?: boolean
    pastParticiple?: boolean
    presentParticiple?: boolean
    thirdPerson?: boolean
    plural?: boolean
    comparative?: boolean
    superlative?: boolean
    other?: boolean
    sourceId?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordForm"]>

  export type WordFormSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    past?: boolean
    pastParticiple?: boolean
    presentParticiple?: boolean
    thirdPerson?: boolean
    plural?: boolean
    comparative?: boolean
    superlative?: boolean
    other?: boolean
    sourceId?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordForm"]>

  export type WordFormSelectScalar = {
    id?: boolean
    wordId?: boolean
    past?: boolean
    pastParticiple?: boolean
    presentParticiple?: boolean
    thirdPerson?: boolean
    plural?: boolean
    comparative?: boolean
    superlative?: boolean
    other?: boolean
    sourceId?: boolean
    createdAt?: boolean
  }

  export type WordFormInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }
  export type WordFormIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }

  export type $WordFormPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WordForm"
    objects: {
      word: Prisma.$WordPayload<ExtArgs>
      source: Prisma.$DataSourcePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      wordId: string
      past: string | null
      pastParticiple: string | null
      presentParticiple: string | null
      thirdPerson: string | null
      plural: string | null
      comparative: string | null
      superlative: string | null
      other: string | null
      sourceId: string
      createdAt: Date
    }, ExtArgs["result"]["wordForm"]>
    composites: {}
  }

  type WordFormGetPayload<S extends boolean | null | undefined | WordFormDefaultArgs> = $Result.GetResult<Prisma.$WordFormPayload, S>

  type WordFormCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WordFormFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WordFormCountAggregateInputType | true
    }

  export interface WordFormDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WordForm'], meta: { name: 'WordForm' } }
    /**
     * Find zero or one WordForm that matches the filter.
     * @param {WordFormFindUniqueArgs} args - Arguments to find a WordForm
     * @example
     * // Get one WordForm
     * const wordForm = await prisma.wordForm.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WordFormFindUniqueArgs>(args: SelectSubset<T, WordFormFindUniqueArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one WordForm that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WordFormFindUniqueOrThrowArgs} args - Arguments to find a WordForm
     * @example
     * // Get one WordForm
     * const wordForm = await prisma.wordForm.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WordFormFindUniqueOrThrowArgs>(args: SelectSubset<T, WordFormFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first WordForm that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormFindFirstArgs} args - Arguments to find a WordForm
     * @example
     * // Get one WordForm
     * const wordForm = await prisma.wordForm.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WordFormFindFirstArgs>(args?: SelectSubset<T, WordFormFindFirstArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first WordForm that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormFindFirstOrThrowArgs} args - Arguments to find a WordForm
     * @example
     * // Get one WordForm
     * const wordForm = await prisma.wordForm.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WordFormFindFirstOrThrowArgs>(args?: SelectSubset<T, WordFormFindFirstOrThrowArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more WordForms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WordForms
     * const wordForms = await prisma.wordForm.findMany()
     * 
     * // Get first 10 WordForms
     * const wordForms = await prisma.wordForm.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wordFormWithIdOnly = await prisma.wordForm.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WordFormFindManyArgs>(args?: SelectSubset<T, WordFormFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a WordForm.
     * @param {WordFormCreateArgs} args - Arguments to create a WordForm.
     * @example
     * // Create one WordForm
     * const WordForm = await prisma.wordForm.create({
     *   data: {
     *     // ... data to create a WordForm
     *   }
     * })
     * 
     */
    create<T extends WordFormCreateArgs>(args: SelectSubset<T, WordFormCreateArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many WordForms.
     * @param {WordFormCreateManyArgs} args - Arguments to create many WordForms.
     * @example
     * // Create many WordForms
     * const wordForm = await prisma.wordForm.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WordFormCreateManyArgs>(args?: SelectSubset<T, WordFormCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WordForms and returns the data saved in the database.
     * @param {WordFormCreateManyAndReturnArgs} args - Arguments to create many WordForms.
     * @example
     * // Create many WordForms
     * const wordForm = await prisma.wordForm.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WordForms and only return the `id`
     * const wordFormWithIdOnly = await prisma.wordForm.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WordFormCreateManyAndReturnArgs>(args?: SelectSubset<T, WordFormCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a WordForm.
     * @param {WordFormDeleteArgs} args - Arguments to delete one WordForm.
     * @example
     * // Delete one WordForm
     * const WordForm = await prisma.wordForm.delete({
     *   where: {
     *     // ... filter to delete one WordForm
     *   }
     * })
     * 
     */
    delete<T extends WordFormDeleteArgs>(args: SelectSubset<T, WordFormDeleteArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one WordForm.
     * @param {WordFormUpdateArgs} args - Arguments to update one WordForm.
     * @example
     * // Update one WordForm
     * const wordForm = await prisma.wordForm.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WordFormUpdateArgs>(args: SelectSubset<T, WordFormUpdateArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more WordForms.
     * @param {WordFormDeleteManyArgs} args - Arguments to filter WordForms to delete.
     * @example
     * // Delete a few WordForms
     * const { count } = await prisma.wordForm.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WordFormDeleteManyArgs>(args?: SelectSubset<T, WordFormDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WordForms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WordForms
     * const wordForm = await prisma.wordForm.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WordFormUpdateManyArgs>(args: SelectSubset<T, WordFormUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WordForm.
     * @param {WordFormUpsertArgs} args - Arguments to update or create a WordForm.
     * @example
     * // Update or create a WordForm
     * const wordForm = await prisma.wordForm.upsert({
     *   create: {
     *     // ... data to create a WordForm
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WordForm we want to update
     *   }
     * })
     */
    upsert<T extends WordFormUpsertArgs>(args: SelectSubset<T, WordFormUpsertArgs<ExtArgs>>): Prisma__WordFormClient<$Result.GetResult<Prisma.$WordFormPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of WordForms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormCountArgs} args - Arguments to filter WordForms to count.
     * @example
     * // Count the number of WordForms
     * const count = await prisma.wordForm.count({
     *   where: {
     *     // ... the filter for the WordForms we want to count
     *   }
     * })
    **/
    count<T extends WordFormCountArgs>(
      args?: Subset<T, WordFormCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WordFormCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WordForm.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WordFormAggregateArgs>(args: Subset<T, WordFormAggregateArgs>): Prisma.PrismaPromise<GetWordFormAggregateType<T>>

    /**
     * Group by WordForm.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordFormGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WordFormGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WordFormGroupByArgs['orderBy'] }
        : { orderBy?: WordFormGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WordFormGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWordFormGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WordForm model
   */
  readonly fields: WordFormFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WordForm.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WordFormClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    word<T extends WordDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WordDefaultArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    source<T extends DataSourceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DataSourceDefaultArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WordForm model
   */ 
  interface WordFormFieldRefs {
    readonly id: FieldRef<"WordForm", 'String'>
    readonly wordId: FieldRef<"WordForm", 'String'>
    readonly past: FieldRef<"WordForm", 'String'>
    readonly pastParticiple: FieldRef<"WordForm", 'String'>
    readonly presentParticiple: FieldRef<"WordForm", 'String'>
    readonly thirdPerson: FieldRef<"WordForm", 'String'>
    readonly plural: FieldRef<"WordForm", 'String'>
    readonly comparative: FieldRef<"WordForm", 'String'>
    readonly superlative: FieldRef<"WordForm", 'String'>
    readonly other: FieldRef<"WordForm", 'String'>
    readonly sourceId: FieldRef<"WordForm", 'String'>
    readonly createdAt: FieldRef<"WordForm", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WordForm findUnique
   */
  export type WordFormFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * Filter, which WordForm to fetch.
     */
    where: WordFormWhereUniqueInput
  }

  /**
   * WordForm findUniqueOrThrow
   */
  export type WordFormFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * Filter, which WordForm to fetch.
     */
    where: WordFormWhereUniqueInput
  }

  /**
   * WordForm findFirst
   */
  export type WordFormFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * Filter, which WordForm to fetch.
     */
    where?: WordFormWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordForms to fetch.
     */
    orderBy?: WordFormOrderByWithRelationInput | WordFormOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordForms.
     */
    cursor?: WordFormWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordForms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordForms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordForms.
     */
    distinct?: WordFormScalarFieldEnum | WordFormScalarFieldEnum[]
  }

  /**
   * WordForm findFirstOrThrow
   */
  export type WordFormFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * Filter, which WordForm to fetch.
     */
    where?: WordFormWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordForms to fetch.
     */
    orderBy?: WordFormOrderByWithRelationInput | WordFormOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordForms.
     */
    cursor?: WordFormWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordForms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordForms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordForms.
     */
    distinct?: WordFormScalarFieldEnum | WordFormScalarFieldEnum[]
  }

  /**
   * WordForm findMany
   */
  export type WordFormFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * Filter, which WordForms to fetch.
     */
    where?: WordFormWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordForms to fetch.
     */
    orderBy?: WordFormOrderByWithRelationInput | WordFormOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WordForms.
     */
    cursor?: WordFormWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordForms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordForms.
     */
    skip?: number
    distinct?: WordFormScalarFieldEnum | WordFormScalarFieldEnum[]
  }

  /**
   * WordForm create
   */
  export type WordFormCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * The data needed to create a WordForm.
     */
    data: XOR<WordFormCreateInput, WordFormUncheckedCreateInput>
  }

  /**
   * WordForm createMany
   */
  export type WordFormCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WordForms.
     */
    data: WordFormCreateManyInput | WordFormCreateManyInput[]
  }

  /**
   * WordForm createManyAndReturn
   */
  export type WordFormCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many WordForms.
     */
    data: WordFormCreateManyInput | WordFormCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WordForm update
   */
  export type WordFormUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * The data needed to update a WordForm.
     */
    data: XOR<WordFormUpdateInput, WordFormUncheckedUpdateInput>
    /**
     * Choose, which WordForm to update.
     */
    where: WordFormWhereUniqueInput
  }

  /**
   * WordForm updateMany
   */
  export type WordFormUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WordForms.
     */
    data: XOR<WordFormUpdateManyMutationInput, WordFormUncheckedUpdateManyInput>
    /**
     * Filter which WordForms to update
     */
    where?: WordFormWhereInput
  }

  /**
   * WordForm upsert
   */
  export type WordFormUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * The filter to search for the WordForm to update in case it exists.
     */
    where: WordFormWhereUniqueInput
    /**
     * In case the WordForm found by the `where` argument doesn't exist, create a new WordForm with this data.
     */
    create: XOR<WordFormCreateInput, WordFormUncheckedCreateInput>
    /**
     * In case the WordForm was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WordFormUpdateInput, WordFormUncheckedUpdateInput>
  }

  /**
   * WordForm delete
   */
  export type WordFormDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
    /**
     * Filter which WordForm to delete.
     */
    where: WordFormWhereUniqueInput
  }

  /**
   * WordForm deleteMany
   */
  export type WordFormDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordForms to delete
     */
    where?: WordFormWhereInput
  }

  /**
   * WordForm without action
   */
  export type WordFormDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordForm
     */
    select?: WordFormSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordFormInclude<ExtArgs> | null
  }


  /**
   * Model ExamCategory
   */

  export type AggregateExamCategory = {
    _count: ExamCategoryCountAggregateOutputType | null
    _avg: ExamCategoryAvgAggregateOutputType | null
    _sum: ExamCategorySumAggregateOutputType | null
    _min: ExamCategoryMinAggregateOutputType | null
    _max: ExamCategoryMaxAggregateOutputType | null
  }

  export type ExamCategoryAvgAggregateOutputType = {
    level: number | null
  }

  export type ExamCategorySumAggregateOutputType = {
    level: number | null
  }

  export type ExamCategoryMinAggregateOutputType = {
    id: string | null
    slug: string | null
    nameZh: string | null
    nameEn: string | null
    level: number | null
    hasVerifiedList: boolean | null
    hasRealFrequency: boolean | null
    note: string | null
  }

  export type ExamCategoryMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    nameZh: string | null
    nameEn: string | null
    level: number | null
    hasVerifiedList: boolean | null
    hasRealFrequency: boolean | null
    note: string | null
  }

  export type ExamCategoryCountAggregateOutputType = {
    id: number
    slug: number
    nameZh: number
    nameEn: number
    level: number
    hasVerifiedList: number
    hasRealFrequency: number
    note: number
    _all: number
  }


  export type ExamCategoryAvgAggregateInputType = {
    level?: true
  }

  export type ExamCategorySumAggregateInputType = {
    level?: true
  }

  export type ExamCategoryMinAggregateInputType = {
    id?: true
    slug?: true
    nameZh?: true
    nameEn?: true
    level?: true
    hasVerifiedList?: true
    hasRealFrequency?: true
    note?: true
  }

  export type ExamCategoryMaxAggregateInputType = {
    id?: true
    slug?: true
    nameZh?: true
    nameEn?: true
    level?: true
    hasVerifiedList?: true
    hasRealFrequency?: true
    note?: true
  }

  export type ExamCategoryCountAggregateInputType = {
    id?: true
    slug?: true
    nameZh?: true
    nameEn?: true
    level?: true
    hasVerifiedList?: true
    hasRealFrequency?: true
    note?: true
    _all?: true
  }

  export type ExamCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamCategory to aggregate.
     */
    where?: ExamCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCategories to fetch.
     */
    orderBy?: ExamCategoryOrderByWithRelationInput | ExamCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExamCategories
    **/
    _count?: true | ExamCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamCategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamCategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamCategoryMaxAggregateInputType
  }

  export type GetExamCategoryAggregateType<T extends ExamCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateExamCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExamCategory[P]>
      : GetScalarType<T[P], AggregateExamCategory[P]>
  }




  export type ExamCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamCategoryWhereInput
    orderBy?: ExamCategoryOrderByWithAggregationInput | ExamCategoryOrderByWithAggregationInput[]
    by: ExamCategoryScalarFieldEnum[] | ExamCategoryScalarFieldEnum
    having?: ExamCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamCategoryCountAggregateInputType | true
    _avg?: ExamCategoryAvgAggregateInputType
    _sum?: ExamCategorySumAggregateInputType
    _min?: ExamCategoryMinAggregateInputType
    _max?: ExamCategoryMaxAggregateInputType
  }

  export type ExamCategoryGroupByOutputType = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    level: number
    hasVerifiedList: boolean
    hasRealFrequency: boolean
    note: string | null
    _count: ExamCategoryCountAggregateOutputType | null
    _avg: ExamCategoryAvgAggregateOutputType | null
    _sum: ExamCategorySumAggregateOutputType | null
    _min: ExamCategoryMinAggregateOutputType | null
    _max: ExamCategoryMaxAggregateOutputType | null
  }

  type GetExamCategoryGroupByPayload<T extends ExamCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], ExamCategoryGroupByOutputType[P]>
        }
      >
    >


  export type ExamCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    nameZh?: boolean
    nameEn?: boolean
    level?: boolean
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: boolean
    tags?: boolean | ExamCategory$tagsArgs<ExtArgs>
    _count?: boolean | ExamCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examCategory"]>

  export type ExamCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    nameZh?: boolean
    nameEn?: boolean
    level?: boolean
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: boolean
  }, ExtArgs["result"]["examCategory"]>

  export type ExamCategorySelectScalar = {
    id?: boolean
    slug?: boolean
    nameZh?: boolean
    nameEn?: boolean
    level?: boolean
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: boolean
  }

  export type ExamCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tags?: boolean | ExamCategory$tagsArgs<ExtArgs>
    _count?: boolean | ExamCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ExamCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ExamCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExamCategory"
    objects: {
      tags: Prisma.$WordExamTagPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      nameZh: string
      nameEn: string
      level: number
      hasVerifiedList: boolean
      hasRealFrequency: boolean
      note: string | null
    }, ExtArgs["result"]["examCategory"]>
    composites: {}
  }

  type ExamCategoryGetPayload<S extends boolean | null | undefined | ExamCategoryDefaultArgs> = $Result.GetResult<Prisma.$ExamCategoryPayload, S>

  type ExamCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ExamCategoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ExamCategoryCountAggregateInputType | true
    }

  export interface ExamCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExamCategory'], meta: { name: 'ExamCategory' } }
    /**
     * Find zero or one ExamCategory that matches the filter.
     * @param {ExamCategoryFindUniqueArgs} args - Arguments to find a ExamCategory
     * @example
     * // Get one ExamCategory
     * const examCategory = await prisma.examCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamCategoryFindUniqueArgs>(args: SelectSubset<T, ExamCategoryFindUniqueArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ExamCategory that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ExamCategoryFindUniqueOrThrowArgs} args - Arguments to find a ExamCategory
     * @example
     * // Get one ExamCategory
     * const examCategory = await prisma.examCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ExamCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryFindFirstArgs} args - Arguments to find a ExamCategory
     * @example
     * // Get one ExamCategory
     * const examCategory = await prisma.examCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamCategoryFindFirstArgs>(args?: SelectSubset<T, ExamCategoryFindFirstArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ExamCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryFindFirstOrThrowArgs} args - Arguments to find a ExamCategory
     * @example
     * // Get one ExamCategory
     * const examCategory = await prisma.examCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ExamCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExamCategories
     * const examCategories = await prisma.examCategory.findMany()
     * 
     * // Get first 10 ExamCategories
     * const examCategories = await prisma.examCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examCategoryWithIdOnly = await prisma.examCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamCategoryFindManyArgs>(args?: SelectSubset<T, ExamCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ExamCategory.
     * @param {ExamCategoryCreateArgs} args - Arguments to create a ExamCategory.
     * @example
     * // Create one ExamCategory
     * const ExamCategory = await prisma.examCategory.create({
     *   data: {
     *     // ... data to create a ExamCategory
     *   }
     * })
     * 
     */
    create<T extends ExamCategoryCreateArgs>(args: SelectSubset<T, ExamCategoryCreateArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ExamCategories.
     * @param {ExamCategoryCreateManyArgs} args - Arguments to create many ExamCategories.
     * @example
     * // Create many ExamCategories
     * const examCategory = await prisma.examCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamCategoryCreateManyArgs>(args?: SelectSubset<T, ExamCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExamCategories and returns the data saved in the database.
     * @param {ExamCategoryCreateManyAndReturnArgs} args - Arguments to create many ExamCategories.
     * @example
     * // Create many ExamCategories
     * const examCategory = await prisma.examCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExamCategories and only return the `id`
     * const examCategoryWithIdOnly = await prisma.examCategory.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ExamCategory.
     * @param {ExamCategoryDeleteArgs} args - Arguments to delete one ExamCategory.
     * @example
     * // Delete one ExamCategory
     * const ExamCategory = await prisma.examCategory.delete({
     *   where: {
     *     // ... filter to delete one ExamCategory
     *   }
     * })
     * 
     */
    delete<T extends ExamCategoryDeleteArgs>(args: SelectSubset<T, ExamCategoryDeleteArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ExamCategory.
     * @param {ExamCategoryUpdateArgs} args - Arguments to update one ExamCategory.
     * @example
     * // Update one ExamCategory
     * const examCategory = await prisma.examCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamCategoryUpdateArgs>(args: SelectSubset<T, ExamCategoryUpdateArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ExamCategories.
     * @param {ExamCategoryDeleteManyArgs} args - Arguments to filter ExamCategories to delete.
     * @example
     * // Delete a few ExamCategories
     * const { count } = await prisma.examCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamCategoryDeleteManyArgs>(args?: SelectSubset<T, ExamCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExamCategories
     * const examCategory = await prisma.examCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamCategoryUpdateManyArgs>(args: SelectSubset<T, ExamCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ExamCategory.
     * @param {ExamCategoryUpsertArgs} args - Arguments to update or create a ExamCategory.
     * @example
     * // Update or create a ExamCategory
     * const examCategory = await prisma.examCategory.upsert({
     *   create: {
     *     // ... data to create a ExamCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExamCategory we want to update
     *   }
     * })
     */
    upsert<T extends ExamCategoryUpsertArgs>(args: SelectSubset<T, ExamCategoryUpsertArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ExamCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryCountArgs} args - Arguments to filter ExamCategories to count.
     * @example
     * // Count the number of ExamCategories
     * const count = await prisma.examCategory.count({
     *   where: {
     *     // ... the filter for the ExamCategories we want to count
     *   }
     * })
    **/
    count<T extends ExamCategoryCountArgs>(
      args?: Subset<T, ExamCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExamCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamCategoryAggregateArgs>(args: Subset<T, ExamCategoryAggregateArgs>): Prisma.PrismaPromise<GetExamCategoryAggregateType<T>>

    /**
     * Group by ExamCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamCategoryGroupByArgs['orderBy'] }
        : { orderBy?: ExamCategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExamCategory model
   */
  readonly fields: ExamCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExamCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tags<T extends ExamCategory$tagsArgs<ExtArgs> = {}>(args?: Subset<T, ExamCategory$tagsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExamCategory model
   */ 
  interface ExamCategoryFieldRefs {
    readonly id: FieldRef<"ExamCategory", 'String'>
    readonly slug: FieldRef<"ExamCategory", 'String'>
    readonly nameZh: FieldRef<"ExamCategory", 'String'>
    readonly nameEn: FieldRef<"ExamCategory", 'String'>
    readonly level: FieldRef<"ExamCategory", 'Int'>
    readonly hasVerifiedList: FieldRef<"ExamCategory", 'Boolean'>
    readonly hasRealFrequency: FieldRef<"ExamCategory", 'Boolean'>
    readonly note: FieldRef<"ExamCategory", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ExamCategory findUnique
   */
  export type ExamCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ExamCategory to fetch.
     */
    where: ExamCategoryWhereUniqueInput
  }

  /**
   * ExamCategory findUniqueOrThrow
   */
  export type ExamCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ExamCategory to fetch.
     */
    where: ExamCategoryWhereUniqueInput
  }

  /**
   * ExamCategory findFirst
   */
  export type ExamCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ExamCategory to fetch.
     */
    where?: ExamCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCategories to fetch.
     */
    orderBy?: ExamCategoryOrderByWithRelationInput | ExamCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamCategories.
     */
    cursor?: ExamCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamCategories.
     */
    distinct?: ExamCategoryScalarFieldEnum | ExamCategoryScalarFieldEnum[]
  }

  /**
   * ExamCategory findFirstOrThrow
   */
  export type ExamCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ExamCategory to fetch.
     */
    where?: ExamCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCategories to fetch.
     */
    orderBy?: ExamCategoryOrderByWithRelationInput | ExamCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamCategories.
     */
    cursor?: ExamCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamCategories.
     */
    distinct?: ExamCategoryScalarFieldEnum | ExamCategoryScalarFieldEnum[]
  }

  /**
   * ExamCategory findMany
   */
  export type ExamCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ExamCategories to fetch.
     */
    where?: ExamCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCategories to fetch.
     */
    orderBy?: ExamCategoryOrderByWithRelationInput | ExamCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExamCategories.
     */
    cursor?: ExamCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCategories.
     */
    skip?: number
    distinct?: ExamCategoryScalarFieldEnum | ExamCategoryScalarFieldEnum[]
  }

  /**
   * ExamCategory create
   */
  export type ExamCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a ExamCategory.
     */
    data: XOR<ExamCategoryCreateInput, ExamCategoryUncheckedCreateInput>
  }

  /**
   * ExamCategory createMany
   */
  export type ExamCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExamCategories.
     */
    data: ExamCategoryCreateManyInput | ExamCategoryCreateManyInput[]
  }

  /**
   * ExamCategory createManyAndReturn
   */
  export type ExamCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ExamCategories.
     */
    data: ExamCategoryCreateManyInput | ExamCategoryCreateManyInput[]
  }

  /**
   * ExamCategory update
   */
  export type ExamCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a ExamCategory.
     */
    data: XOR<ExamCategoryUpdateInput, ExamCategoryUncheckedUpdateInput>
    /**
     * Choose, which ExamCategory to update.
     */
    where: ExamCategoryWhereUniqueInput
  }

  /**
   * ExamCategory updateMany
   */
  export type ExamCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExamCategories.
     */
    data: XOR<ExamCategoryUpdateManyMutationInput, ExamCategoryUncheckedUpdateManyInput>
    /**
     * Filter which ExamCategories to update
     */
    where?: ExamCategoryWhereInput
  }

  /**
   * ExamCategory upsert
   */
  export type ExamCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the ExamCategory to update in case it exists.
     */
    where: ExamCategoryWhereUniqueInput
    /**
     * In case the ExamCategory found by the `where` argument doesn't exist, create a new ExamCategory with this data.
     */
    create: XOR<ExamCategoryCreateInput, ExamCategoryUncheckedCreateInput>
    /**
     * In case the ExamCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamCategoryUpdateInput, ExamCategoryUncheckedUpdateInput>
  }

  /**
   * ExamCategory delete
   */
  export type ExamCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
    /**
     * Filter which ExamCategory to delete.
     */
    where: ExamCategoryWhereUniqueInput
  }

  /**
   * ExamCategory deleteMany
   */
  export type ExamCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamCategories to delete
     */
    where?: ExamCategoryWhereInput
  }

  /**
   * ExamCategory.tags
   */
  export type ExamCategory$tagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    where?: WordExamTagWhereInput
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    cursor?: WordExamTagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordExamTagScalarFieldEnum | WordExamTagScalarFieldEnum[]
  }

  /**
   * ExamCategory without action
   */
  export type ExamCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCategory
     */
    select?: ExamCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCategoryInclude<ExtArgs> | null
  }


  /**
   * Model WordExamTag
   */

  export type AggregateWordExamTag = {
    _count: WordExamTagCountAggregateOutputType | null
    _avg: WordExamTagAvgAggregateOutputType | null
    _sum: WordExamTagSumAggregateOutputType | null
    _min: WordExamTagMinAggregateOutputType | null
    _max: WordExamTagMaxAggregateOutputType | null
  }

  export type WordExamTagAvgAggregateOutputType = {
    examFrequency: number | null
  }

  export type WordExamTagSumAggregateOutputType = {
    examFrequency: number | null
  }

  export type WordExamTagMinAggregateOutputType = {
    id: string | null
    wordId: string | null
    examId: string | null
    tagSource: string | null
    verified: boolean | null
    examFrequency: number | null
    frequencyScope: string | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type WordExamTagMaxAggregateOutputType = {
    id: string | null
    wordId: string | null
    examId: string | null
    tagSource: string | null
    verified: boolean | null
    examFrequency: number | null
    frequencyScope: string | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type WordExamTagCountAggregateOutputType = {
    id: number
    wordId: number
    examId: number
    tagSource: number
    verified: number
    examFrequency: number
    frequencyScope: number
    sourceId: number
    createdAt: number
    _all: number
  }


  export type WordExamTagAvgAggregateInputType = {
    examFrequency?: true
  }

  export type WordExamTagSumAggregateInputType = {
    examFrequency?: true
  }

  export type WordExamTagMinAggregateInputType = {
    id?: true
    wordId?: true
    examId?: true
    tagSource?: true
    verified?: true
    examFrequency?: true
    frequencyScope?: true
    sourceId?: true
    createdAt?: true
  }

  export type WordExamTagMaxAggregateInputType = {
    id?: true
    wordId?: true
    examId?: true
    tagSource?: true
    verified?: true
    examFrequency?: true
    frequencyScope?: true
    sourceId?: true
    createdAt?: true
  }

  export type WordExamTagCountAggregateInputType = {
    id?: true
    wordId?: true
    examId?: true
    tagSource?: true
    verified?: true
    examFrequency?: true
    frequencyScope?: true
    sourceId?: true
    createdAt?: true
    _all?: true
  }

  export type WordExamTagAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordExamTag to aggregate.
     */
    where?: WordExamTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordExamTags to fetch.
     */
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WordExamTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordExamTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordExamTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WordExamTags
    **/
    _count?: true | WordExamTagCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WordExamTagAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WordExamTagSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WordExamTagMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WordExamTagMaxAggregateInputType
  }

  export type GetWordExamTagAggregateType<T extends WordExamTagAggregateArgs> = {
        [P in keyof T & keyof AggregateWordExamTag]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWordExamTag[P]>
      : GetScalarType<T[P], AggregateWordExamTag[P]>
  }




  export type WordExamTagGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordExamTagWhereInput
    orderBy?: WordExamTagOrderByWithAggregationInput | WordExamTagOrderByWithAggregationInput[]
    by: WordExamTagScalarFieldEnum[] | WordExamTagScalarFieldEnum
    having?: WordExamTagScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WordExamTagCountAggregateInputType | true
    _avg?: WordExamTagAvgAggregateInputType
    _sum?: WordExamTagSumAggregateInputType
    _min?: WordExamTagMinAggregateInputType
    _max?: WordExamTagMaxAggregateInputType
  }

  export type WordExamTagGroupByOutputType = {
    id: string
    wordId: string
    examId: string
    tagSource: string
    verified: boolean
    examFrequency: number | null
    frequencyScope: string | null
    sourceId: string
    createdAt: Date
    _count: WordExamTagCountAggregateOutputType | null
    _avg: WordExamTagAvgAggregateOutputType | null
    _sum: WordExamTagSumAggregateOutputType | null
    _min: WordExamTagMinAggregateOutputType | null
    _max: WordExamTagMaxAggregateOutputType | null
  }

  type GetWordExamTagGroupByPayload<T extends WordExamTagGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WordExamTagGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WordExamTagGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WordExamTagGroupByOutputType[P]>
            : GetScalarType<T[P], WordExamTagGroupByOutputType[P]>
        }
      >
    >


  export type WordExamTagSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    examId?: boolean
    tagSource?: boolean
    verified?: boolean
    examFrequency?: boolean
    frequencyScope?: boolean
    sourceId?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    exam?: boolean | ExamCategoryDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordExamTag"]>

  export type WordExamTagSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    examId?: boolean
    tagSource?: boolean
    verified?: boolean
    examFrequency?: boolean
    frequencyScope?: boolean
    sourceId?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    exam?: boolean | ExamCategoryDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordExamTag"]>

  export type WordExamTagSelectScalar = {
    id?: boolean
    wordId?: boolean
    examId?: boolean
    tagSource?: boolean
    verified?: boolean
    examFrequency?: boolean
    frequencyScope?: boolean
    sourceId?: boolean
    createdAt?: boolean
  }

  export type WordExamTagInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    exam?: boolean | ExamCategoryDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }
  export type WordExamTagIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    exam?: boolean | ExamCategoryDefaultArgs<ExtArgs>
    source?: boolean | DataSourceDefaultArgs<ExtArgs>
  }

  export type $WordExamTagPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WordExamTag"
    objects: {
      word: Prisma.$WordPayload<ExtArgs>
      exam: Prisma.$ExamCategoryPayload<ExtArgs>
      source: Prisma.$DataSourcePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      wordId: string
      examId: string
      tagSource: string
      verified: boolean
      examFrequency: number | null
      frequencyScope: string | null
      sourceId: string
      createdAt: Date
    }, ExtArgs["result"]["wordExamTag"]>
    composites: {}
  }

  type WordExamTagGetPayload<S extends boolean | null | undefined | WordExamTagDefaultArgs> = $Result.GetResult<Prisma.$WordExamTagPayload, S>

  type WordExamTagCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WordExamTagFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WordExamTagCountAggregateInputType | true
    }

  export interface WordExamTagDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WordExamTag'], meta: { name: 'WordExamTag' } }
    /**
     * Find zero or one WordExamTag that matches the filter.
     * @param {WordExamTagFindUniqueArgs} args - Arguments to find a WordExamTag
     * @example
     * // Get one WordExamTag
     * const wordExamTag = await prisma.wordExamTag.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WordExamTagFindUniqueArgs>(args: SelectSubset<T, WordExamTagFindUniqueArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one WordExamTag that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WordExamTagFindUniqueOrThrowArgs} args - Arguments to find a WordExamTag
     * @example
     * // Get one WordExamTag
     * const wordExamTag = await prisma.wordExamTag.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WordExamTagFindUniqueOrThrowArgs>(args: SelectSubset<T, WordExamTagFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first WordExamTag that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagFindFirstArgs} args - Arguments to find a WordExamTag
     * @example
     * // Get one WordExamTag
     * const wordExamTag = await prisma.wordExamTag.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WordExamTagFindFirstArgs>(args?: SelectSubset<T, WordExamTagFindFirstArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first WordExamTag that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagFindFirstOrThrowArgs} args - Arguments to find a WordExamTag
     * @example
     * // Get one WordExamTag
     * const wordExamTag = await prisma.wordExamTag.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WordExamTagFindFirstOrThrowArgs>(args?: SelectSubset<T, WordExamTagFindFirstOrThrowArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more WordExamTags that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WordExamTags
     * const wordExamTags = await prisma.wordExamTag.findMany()
     * 
     * // Get first 10 WordExamTags
     * const wordExamTags = await prisma.wordExamTag.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wordExamTagWithIdOnly = await prisma.wordExamTag.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WordExamTagFindManyArgs>(args?: SelectSubset<T, WordExamTagFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a WordExamTag.
     * @param {WordExamTagCreateArgs} args - Arguments to create a WordExamTag.
     * @example
     * // Create one WordExamTag
     * const WordExamTag = await prisma.wordExamTag.create({
     *   data: {
     *     // ... data to create a WordExamTag
     *   }
     * })
     * 
     */
    create<T extends WordExamTagCreateArgs>(args: SelectSubset<T, WordExamTagCreateArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many WordExamTags.
     * @param {WordExamTagCreateManyArgs} args - Arguments to create many WordExamTags.
     * @example
     * // Create many WordExamTags
     * const wordExamTag = await prisma.wordExamTag.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WordExamTagCreateManyArgs>(args?: SelectSubset<T, WordExamTagCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WordExamTags and returns the data saved in the database.
     * @param {WordExamTagCreateManyAndReturnArgs} args - Arguments to create many WordExamTags.
     * @example
     * // Create many WordExamTags
     * const wordExamTag = await prisma.wordExamTag.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WordExamTags and only return the `id`
     * const wordExamTagWithIdOnly = await prisma.wordExamTag.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WordExamTagCreateManyAndReturnArgs>(args?: SelectSubset<T, WordExamTagCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a WordExamTag.
     * @param {WordExamTagDeleteArgs} args - Arguments to delete one WordExamTag.
     * @example
     * // Delete one WordExamTag
     * const WordExamTag = await prisma.wordExamTag.delete({
     *   where: {
     *     // ... filter to delete one WordExamTag
     *   }
     * })
     * 
     */
    delete<T extends WordExamTagDeleteArgs>(args: SelectSubset<T, WordExamTagDeleteArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one WordExamTag.
     * @param {WordExamTagUpdateArgs} args - Arguments to update one WordExamTag.
     * @example
     * // Update one WordExamTag
     * const wordExamTag = await prisma.wordExamTag.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WordExamTagUpdateArgs>(args: SelectSubset<T, WordExamTagUpdateArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more WordExamTags.
     * @param {WordExamTagDeleteManyArgs} args - Arguments to filter WordExamTags to delete.
     * @example
     * // Delete a few WordExamTags
     * const { count } = await prisma.wordExamTag.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WordExamTagDeleteManyArgs>(args?: SelectSubset<T, WordExamTagDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WordExamTags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WordExamTags
     * const wordExamTag = await prisma.wordExamTag.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WordExamTagUpdateManyArgs>(args: SelectSubset<T, WordExamTagUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WordExamTag.
     * @param {WordExamTagUpsertArgs} args - Arguments to update or create a WordExamTag.
     * @example
     * // Update or create a WordExamTag
     * const wordExamTag = await prisma.wordExamTag.upsert({
     *   create: {
     *     // ... data to create a WordExamTag
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WordExamTag we want to update
     *   }
     * })
     */
    upsert<T extends WordExamTagUpsertArgs>(args: SelectSubset<T, WordExamTagUpsertArgs<ExtArgs>>): Prisma__WordExamTagClient<$Result.GetResult<Prisma.$WordExamTagPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of WordExamTags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagCountArgs} args - Arguments to filter WordExamTags to count.
     * @example
     * // Count the number of WordExamTags
     * const count = await prisma.wordExamTag.count({
     *   where: {
     *     // ... the filter for the WordExamTags we want to count
     *   }
     * })
    **/
    count<T extends WordExamTagCountArgs>(
      args?: Subset<T, WordExamTagCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WordExamTagCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WordExamTag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WordExamTagAggregateArgs>(args: Subset<T, WordExamTagAggregateArgs>): Prisma.PrismaPromise<GetWordExamTagAggregateType<T>>

    /**
     * Group by WordExamTag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordExamTagGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WordExamTagGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WordExamTagGroupByArgs['orderBy'] }
        : { orderBy?: WordExamTagGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WordExamTagGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWordExamTagGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WordExamTag model
   */
  readonly fields: WordExamTagFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WordExamTag.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WordExamTagClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    word<T extends WordDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WordDefaultArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    exam<T extends ExamCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamCategoryDefaultArgs<ExtArgs>>): Prisma__ExamCategoryClient<$Result.GetResult<Prisma.$ExamCategoryPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    source<T extends DataSourceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DataSourceDefaultArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WordExamTag model
   */ 
  interface WordExamTagFieldRefs {
    readonly id: FieldRef<"WordExamTag", 'String'>
    readonly wordId: FieldRef<"WordExamTag", 'String'>
    readonly examId: FieldRef<"WordExamTag", 'String'>
    readonly tagSource: FieldRef<"WordExamTag", 'String'>
    readonly verified: FieldRef<"WordExamTag", 'Boolean'>
    readonly examFrequency: FieldRef<"WordExamTag", 'Int'>
    readonly frequencyScope: FieldRef<"WordExamTag", 'String'>
    readonly sourceId: FieldRef<"WordExamTag", 'String'>
    readonly createdAt: FieldRef<"WordExamTag", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WordExamTag findUnique
   */
  export type WordExamTagFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * Filter, which WordExamTag to fetch.
     */
    where: WordExamTagWhereUniqueInput
  }

  /**
   * WordExamTag findUniqueOrThrow
   */
  export type WordExamTagFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * Filter, which WordExamTag to fetch.
     */
    where: WordExamTagWhereUniqueInput
  }

  /**
   * WordExamTag findFirst
   */
  export type WordExamTagFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * Filter, which WordExamTag to fetch.
     */
    where?: WordExamTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordExamTags to fetch.
     */
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordExamTags.
     */
    cursor?: WordExamTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordExamTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordExamTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordExamTags.
     */
    distinct?: WordExamTagScalarFieldEnum | WordExamTagScalarFieldEnum[]
  }

  /**
   * WordExamTag findFirstOrThrow
   */
  export type WordExamTagFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * Filter, which WordExamTag to fetch.
     */
    where?: WordExamTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordExamTags to fetch.
     */
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordExamTags.
     */
    cursor?: WordExamTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordExamTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordExamTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordExamTags.
     */
    distinct?: WordExamTagScalarFieldEnum | WordExamTagScalarFieldEnum[]
  }

  /**
   * WordExamTag findMany
   */
  export type WordExamTagFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * Filter, which WordExamTags to fetch.
     */
    where?: WordExamTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordExamTags to fetch.
     */
    orderBy?: WordExamTagOrderByWithRelationInput | WordExamTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WordExamTags.
     */
    cursor?: WordExamTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordExamTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordExamTags.
     */
    skip?: number
    distinct?: WordExamTagScalarFieldEnum | WordExamTagScalarFieldEnum[]
  }

  /**
   * WordExamTag create
   */
  export type WordExamTagCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * The data needed to create a WordExamTag.
     */
    data: XOR<WordExamTagCreateInput, WordExamTagUncheckedCreateInput>
  }

  /**
   * WordExamTag createMany
   */
  export type WordExamTagCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WordExamTags.
     */
    data: WordExamTagCreateManyInput | WordExamTagCreateManyInput[]
  }

  /**
   * WordExamTag createManyAndReturn
   */
  export type WordExamTagCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many WordExamTags.
     */
    data: WordExamTagCreateManyInput | WordExamTagCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WordExamTag update
   */
  export type WordExamTagUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * The data needed to update a WordExamTag.
     */
    data: XOR<WordExamTagUpdateInput, WordExamTagUncheckedUpdateInput>
    /**
     * Choose, which WordExamTag to update.
     */
    where: WordExamTagWhereUniqueInput
  }

  /**
   * WordExamTag updateMany
   */
  export type WordExamTagUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WordExamTags.
     */
    data: XOR<WordExamTagUpdateManyMutationInput, WordExamTagUncheckedUpdateManyInput>
    /**
     * Filter which WordExamTags to update
     */
    where?: WordExamTagWhereInput
  }

  /**
   * WordExamTag upsert
   */
  export type WordExamTagUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * The filter to search for the WordExamTag to update in case it exists.
     */
    where: WordExamTagWhereUniqueInput
    /**
     * In case the WordExamTag found by the `where` argument doesn't exist, create a new WordExamTag with this data.
     */
    create: XOR<WordExamTagCreateInput, WordExamTagUncheckedCreateInput>
    /**
     * In case the WordExamTag was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WordExamTagUpdateInput, WordExamTagUncheckedUpdateInput>
  }

  /**
   * WordExamTag delete
   */
  export type WordExamTagDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
    /**
     * Filter which WordExamTag to delete.
     */
    where: WordExamTagWhereUniqueInput
  }

  /**
   * WordExamTag deleteMany
   */
  export type WordExamTagDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordExamTags to delete
     */
    where?: WordExamTagWhereInput
  }

  /**
   * WordExamTag without action
   */
  export type WordExamTagDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordExamTag
     */
    select?: WordExamTagSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordExamTagInclude<ExtArgs> | null
  }


  /**
   * Model SceneCategory
   */

  export type AggregateSceneCategory = {
    _count: SceneCategoryCountAggregateOutputType | null
    _avg: SceneCategoryAvgAggregateOutputType | null
    _sum: SceneCategorySumAggregateOutputType | null
    _min: SceneCategoryMinAggregateOutputType | null
    _max: SceneCategoryMaxAggregateOutputType | null
  }

  export type SceneCategoryAvgAggregateOutputType = {
    sortOrder: number | null
  }

  export type SceneCategorySumAggregateOutputType = {
    sortOrder: number | null
  }

  export type SceneCategoryMinAggregateOutputType = {
    id: string | null
    slug: string | null
    nameZh: string | null
    nameEn: string | null
    groupSlug: string | null
    groupNameZh: string | null
    keywords: string | null
    description: string | null
    sortOrder: number | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type SceneCategoryMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    nameZh: string | null
    nameEn: string | null
    groupSlug: string | null
    groupNameZh: string | null
    keywords: string | null
    description: string | null
    sortOrder: number | null
    sourceId: string | null
    createdAt: Date | null
  }

  export type SceneCategoryCountAggregateOutputType = {
    id: number
    slug: number
    nameZh: number
    nameEn: number
    groupSlug: number
    groupNameZh: number
    keywords: number
    description: number
    sortOrder: number
    sourceId: number
    createdAt: number
    _all: number
  }


  export type SceneCategoryAvgAggregateInputType = {
    sortOrder?: true
  }

  export type SceneCategorySumAggregateInputType = {
    sortOrder?: true
  }

  export type SceneCategoryMinAggregateInputType = {
    id?: true
    slug?: true
    nameZh?: true
    nameEn?: true
    groupSlug?: true
    groupNameZh?: true
    keywords?: true
    description?: true
    sortOrder?: true
    sourceId?: true
    createdAt?: true
  }

  export type SceneCategoryMaxAggregateInputType = {
    id?: true
    slug?: true
    nameZh?: true
    nameEn?: true
    groupSlug?: true
    groupNameZh?: true
    keywords?: true
    description?: true
    sortOrder?: true
    sourceId?: true
    createdAt?: true
  }

  export type SceneCategoryCountAggregateInputType = {
    id?: true
    slug?: true
    nameZh?: true
    nameEn?: true
    groupSlug?: true
    groupNameZh?: true
    keywords?: true
    description?: true
    sortOrder?: true
    sourceId?: true
    createdAt?: true
    _all?: true
  }

  export type SceneCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SceneCategory to aggregate.
     */
    where?: SceneCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneCategories to fetch.
     */
    orderBy?: SceneCategoryOrderByWithRelationInput | SceneCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SceneCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SceneCategories
    **/
    _count?: true | SceneCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SceneCategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SceneCategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SceneCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SceneCategoryMaxAggregateInputType
  }

  export type GetSceneCategoryAggregateType<T extends SceneCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateSceneCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSceneCategory[P]>
      : GetScalarType<T[P], AggregateSceneCategory[P]>
  }




  export type SceneCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SceneCategoryWhereInput
    orderBy?: SceneCategoryOrderByWithAggregationInput | SceneCategoryOrderByWithAggregationInput[]
    by: SceneCategoryScalarFieldEnum[] | SceneCategoryScalarFieldEnum
    having?: SceneCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SceneCategoryCountAggregateInputType | true
    _avg?: SceneCategoryAvgAggregateInputType
    _sum?: SceneCategorySumAggregateInputType
    _min?: SceneCategoryMinAggregateInputType
    _max?: SceneCategoryMaxAggregateInputType
  }

  export type SceneCategoryGroupByOutputType = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder: number
    sourceId: string | null
    createdAt: Date
    _count: SceneCategoryCountAggregateOutputType | null
    _avg: SceneCategoryAvgAggregateOutputType | null
    _sum: SceneCategorySumAggregateOutputType | null
    _min: SceneCategoryMinAggregateOutputType | null
    _max: SceneCategoryMaxAggregateOutputType | null
  }

  type GetSceneCategoryGroupByPayload<T extends SceneCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SceneCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SceneCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SceneCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], SceneCategoryGroupByOutputType[P]>
        }
      >
    >


  export type SceneCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    nameZh?: boolean
    nameEn?: boolean
    groupSlug?: boolean
    groupNameZh?: boolean
    keywords?: boolean
    description?: boolean
    sortOrder?: boolean
    sourceId?: boolean
    createdAt?: boolean
    source?: boolean | SceneCategory$sourceArgs<ExtArgs>
    words?: boolean | SceneCategory$wordsArgs<ExtArgs>
    logs?: boolean | SceneCategory$logsArgs<ExtArgs>
    _count?: boolean | SceneCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sceneCategory"]>

  export type SceneCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    nameZh?: boolean
    nameEn?: boolean
    groupSlug?: boolean
    groupNameZh?: boolean
    keywords?: boolean
    description?: boolean
    sortOrder?: boolean
    sourceId?: boolean
    createdAt?: boolean
    source?: boolean | SceneCategory$sourceArgs<ExtArgs>
  }, ExtArgs["result"]["sceneCategory"]>

  export type SceneCategorySelectScalar = {
    id?: boolean
    slug?: boolean
    nameZh?: boolean
    nameEn?: boolean
    groupSlug?: boolean
    groupNameZh?: boolean
    keywords?: boolean
    description?: boolean
    sortOrder?: boolean
    sourceId?: boolean
    createdAt?: boolean
  }

  export type SceneCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | SceneCategory$sourceArgs<ExtArgs>
    words?: boolean | SceneCategory$wordsArgs<ExtArgs>
    logs?: boolean | SceneCategory$logsArgs<ExtArgs>
    _count?: boolean | SceneCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SceneCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | SceneCategory$sourceArgs<ExtArgs>
  }

  export type $SceneCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SceneCategory"
    objects: {
      source: Prisma.$DataSourcePayload<ExtArgs> | null
      words: Prisma.$WordSceneRelationPayload<ExtArgs>[]
      logs: Prisma.$RecommendationLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      nameZh: string
      nameEn: string
      groupSlug: string
      groupNameZh: string
      keywords: string
      description: string
      sortOrder: number
      sourceId: string | null
      createdAt: Date
    }, ExtArgs["result"]["sceneCategory"]>
    composites: {}
  }

  type SceneCategoryGetPayload<S extends boolean | null | undefined | SceneCategoryDefaultArgs> = $Result.GetResult<Prisma.$SceneCategoryPayload, S>

  type SceneCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SceneCategoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SceneCategoryCountAggregateInputType | true
    }

  export interface SceneCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SceneCategory'], meta: { name: 'SceneCategory' } }
    /**
     * Find zero or one SceneCategory that matches the filter.
     * @param {SceneCategoryFindUniqueArgs} args - Arguments to find a SceneCategory
     * @example
     * // Get one SceneCategory
     * const sceneCategory = await prisma.sceneCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SceneCategoryFindUniqueArgs>(args: SelectSubset<T, SceneCategoryFindUniqueArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SceneCategory that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SceneCategoryFindUniqueOrThrowArgs} args - Arguments to find a SceneCategory
     * @example
     * // Get one SceneCategory
     * const sceneCategory = await prisma.sceneCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SceneCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, SceneCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SceneCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryFindFirstArgs} args - Arguments to find a SceneCategory
     * @example
     * // Get one SceneCategory
     * const sceneCategory = await prisma.sceneCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SceneCategoryFindFirstArgs>(args?: SelectSubset<T, SceneCategoryFindFirstArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SceneCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryFindFirstOrThrowArgs} args - Arguments to find a SceneCategory
     * @example
     * // Get one SceneCategory
     * const sceneCategory = await prisma.sceneCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SceneCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, SceneCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SceneCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SceneCategories
     * const sceneCategories = await prisma.sceneCategory.findMany()
     * 
     * // Get first 10 SceneCategories
     * const sceneCategories = await prisma.sceneCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sceneCategoryWithIdOnly = await prisma.sceneCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SceneCategoryFindManyArgs>(args?: SelectSubset<T, SceneCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SceneCategory.
     * @param {SceneCategoryCreateArgs} args - Arguments to create a SceneCategory.
     * @example
     * // Create one SceneCategory
     * const SceneCategory = await prisma.sceneCategory.create({
     *   data: {
     *     // ... data to create a SceneCategory
     *   }
     * })
     * 
     */
    create<T extends SceneCategoryCreateArgs>(args: SelectSubset<T, SceneCategoryCreateArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SceneCategories.
     * @param {SceneCategoryCreateManyArgs} args - Arguments to create many SceneCategories.
     * @example
     * // Create many SceneCategories
     * const sceneCategory = await prisma.sceneCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SceneCategoryCreateManyArgs>(args?: SelectSubset<T, SceneCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SceneCategories and returns the data saved in the database.
     * @param {SceneCategoryCreateManyAndReturnArgs} args - Arguments to create many SceneCategories.
     * @example
     * // Create many SceneCategories
     * const sceneCategory = await prisma.sceneCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SceneCategories and only return the `id`
     * const sceneCategoryWithIdOnly = await prisma.sceneCategory.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SceneCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, SceneCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SceneCategory.
     * @param {SceneCategoryDeleteArgs} args - Arguments to delete one SceneCategory.
     * @example
     * // Delete one SceneCategory
     * const SceneCategory = await prisma.sceneCategory.delete({
     *   where: {
     *     // ... filter to delete one SceneCategory
     *   }
     * })
     * 
     */
    delete<T extends SceneCategoryDeleteArgs>(args: SelectSubset<T, SceneCategoryDeleteArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SceneCategory.
     * @param {SceneCategoryUpdateArgs} args - Arguments to update one SceneCategory.
     * @example
     * // Update one SceneCategory
     * const sceneCategory = await prisma.sceneCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SceneCategoryUpdateArgs>(args: SelectSubset<T, SceneCategoryUpdateArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SceneCategories.
     * @param {SceneCategoryDeleteManyArgs} args - Arguments to filter SceneCategories to delete.
     * @example
     * // Delete a few SceneCategories
     * const { count } = await prisma.sceneCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SceneCategoryDeleteManyArgs>(args?: SelectSubset<T, SceneCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SceneCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SceneCategories
     * const sceneCategory = await prisma.sceneCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SceneCategoryUpdateManyArgs>(args: SelectSubset<T, SceneCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SceneCategory.
     * @param {SceneCategoryUpsertArgs} args - Arguments to update or create a SceneCategory.
     * @example
     * // Update or create a SceneCategory
     * const sceneCategory = await prisma.sceneCategory.upsert({
     *   create: {
     *     // ... data to create a SceneCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SceneCategory we want to update
     *   }
     * })
     */
    upsert<T extends SceneCategoryUpsertArgs>(args: SelectSubset<T, SceneCategoryUpsertArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SceneCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryCountArgs} args - Arguments to filter SceneCategories to count.
     * @example
     * // Count the number of SceneCategories
     * const count = await prisma.sceneCategory.count({
     *   where: {
     *     // ... the filter for the SceneCategories we want to count
     *   }
     * })
    **/
    count<T extends SceneCategoryCountArgs>(
      args?: Subset<T, SceneCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SceneCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SceneCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SceneCategoryAggregateArgs>(args: Subset<T, SceneCategoryAggregateArgs>): Prisma.PrismaPromise<GetSceneCategoryAggregateType<T>>

    /**
     * Group by SceneCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneCategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SceneCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SceneCategoryGroupByArgs['orderBy'] }
        : { orderBy?: SceneCategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SceneCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSceneCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SceneCategory model
   */
  readonly fields: SceneCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SceneCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SceneCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    source<T extends SceneCategory$sourceArgs<ExtArgs> = {}>(args?: Subset<T, SceneCategory$sourceArgs<ExtArgs>>): Prisma__DataSourceClient<$Result.GetResult<Prisma.$DataSourcePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    words<T extends SceneCategory$wordsArgs<ExtArgs> = {}>(args?: Subset<T, SceneCategory$wordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findMany"> | Null>
    logs<T extends SceneCategory$logsArgs<ExtArgs> = {}>(args?: Subset<T, SceneCategory$logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SceneCategory model
   */ 
  interface SceneCategoryFieldRefs {
    readonly id: FieldRef<"SceneCategory", 'String'>
    readonly slug: FieldRef<"SceneCategory", 'String'>
    readonly nameZh: FieldRef<"SceneCategory", 'String'>
    readonly nameEn: FieldRef<"SceneCategory", 'String'>
    readonly groupSlug: FieldRef<"SceneCategory", 'String'>
    readonly groupNameZh: FieldRef<"SceneCategory", 'String'>
    readonly keywords: FieldRef<"SceneCategory", 'String'>
    readonly description: FieldRef<"SceneCategory", 'String'>
    readonly sortOrder: FieldRef<"SceneCategory", 'Int'>
    readonly sourceId: FieldRef<"SceneCategory", 'String'>
    readonly createdAt: FieldRef<"SceneCategory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SceneCategory findUnique
   */
  export type SceneCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * Filter, which SceneCategory to fetch.
     */
    where: SceneCategoryWhereUniqueInput
  }

  /**
   * SceneCategory findUniqueOrThrow
   */
  export type SceneCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * Filter, which SceneCategory to fetch.
     */
    where: SceneCategoryWhereUniqueInput
  }

  /**
   * SceneCategory findFirst
   */
  export type SceneCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * Filter, which SceneCategory to fetch.
     */
    where?: SceneCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneCategories to fetch.
     */
    orderBy?: SceneCategoryOrderByWithRelationInput | SceneCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SceneCategories.
     */
    cursor?: SceneCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SceneCategories.
     */
    distinct?: SceneCategoryScalarFieldEnum | SceneCategoryScalarFieldEnum[]
  }

  /**
   * SceneCategory findFirstOrThrow
   */
  export type SceneCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * Filter, which SceneCategory to fetch.
     */
    where?: SceneCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneCategories to fetch.
     */
    orderBy?: SceneCategoryOrderByWithRelationInput | SceneCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SceneCategories.
     */
    cursor?: SceneCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SceneCategories.
     */
    distinct?: SceneCategoryScalarFieldEnum | SceneCategoryScalarFieldEnum[]
  }

  /**
   * SceneCategory findMany
   */
  export type SceneCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * Filter, which SceneCategories to fetch.
     */
    where?: SceneCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneCategories to fetch.
     */
    orderBy?: SceneCategoryOrderByWithRelationInput | SceneCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SceneCategories.
     */
    cursor?: SceneCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneCategories.
     */
    skip?: number
    distinct?: SceneCategoryScalarFieldEnum | SceneCategoryScalarFieldEnum[]
  }

  /**
   * SceneCategory create
   */
  export type SceneCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a SceneCategory.
     */
    data: XOR<SceneCategoryCreateInput, SceneCategoryUncheckedCreateInput>
  }

  /**
   * SceneCategory createMany
   */
  export type SceneCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SceneCategories.
     */
    data: SceneCategoryCreateManyInput | SceneCategoryCreateManyInput[]
  }

  /**
   * SceneCategory createManyAndReturn
   */
  export type SceneCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SceneCategories.
     */
    data: SceneCategoryCreateManyInput | SceneCategoryCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SceneCategory update
   */
  export type SceneCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a SceneCategory.
     */
    data: XOR<SceneCategoryUpdateInput, SceneCategoryUncheckedUpdateInput>
    /**
     * Choose, which SceneCategory to update.
     */
    where: SceneCategoryWhereUniqueInput
  }

  /**
   * SceneCategory updateMany
   */
  export type SceneCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SceneCategories.
     */
    data: XOR<SceneCategoryUpdateManyMutationInput, SceneCategoryUncheckedUpdateManyInput>
    /**
     * Filter which SceneCategories to update
     */
    where?: SceneCategoryWhereInput
  }

  /**
   * SceneCategory upsert
   */
  export type SceneCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the SceneCategory to update in case it exists.
     */
    where: SceneCategoryWhereUniqueInput
    /**
     * In case the SceneCategory found by the `where` argument doesn't exist, create a new SceneCategory with this data.
     */
    create: XOR<SceneCategoryCreateInput, SceneCategoryUncheckedCreateInput>
    /**
     * In case the SceneCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SceneCategoryUpdateInput, SceneCategoryUncheckedUpdateInput>
  }

  /**
   * SceneCategory delete
   */
  export type SceneCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
    /**
     * Filter which SceneCategory to delete.
     */
    where: SceneCategoryWhereUniqueInput
  }

  /**
   * SceneCategory deleteMany
   */
  export type SceneCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SceneCategories to delete
     */
    where?: SceneCategoryWhereInput
  }

  /**
   * SceneCategory.source
   */
  export type SceneCategory$sourceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataSource
     */
    select?: DataSourceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DataSourceInclude<ExtArgs> | null
    where?: DataSourceWhereInput
  }

  /**
   * SceneCategory.words
   */
  export type SceneCategory$wordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    where?: WordSceneRelationWhereInput
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    cursor?: WordSceneRelationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WordSceneRelationScalarFieldEnum | WordSceneRelationScalarFieldEnum[]
  }

  /**
   * SceneCategory.logs
   */
  export type SceneCategory$logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    where?: RecommendationLogWhereInput
    orderBy?: RecommendationLogOrderByWithRelationInput | RecommendationLogOrderByWithRelationInput[]
    cursor?: RecommendationLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RecommendationLogScalarFieldEnum | RecommendationLogScalarFieldEnum[]
  }

  /**
   * SceneCategory without action
   */
  export type SceneCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneCategory
     */
    select?: SceneCategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SceneCategoryInclude<ExtArgs> | null
  }


  /**
   * Model WordSceneRelation
   */

  export type AggregateWordSceneRelation = {
    _count: WordSceneRelationCountAggregateOutputType | null
    _avg: WordSceneRelationAvgAggregateOutputType | null
    _sum: WordSceneRelationSumAggregateOutputType | null
    _min: WordSceneRelationMinAggregateOutputType | null
    _max: WordSceneRelationMaxAggregateOutputType | null
  }

  export type WordSceneRelationAvgAggregateOutputType = {
    relevance: number | null
    visualScore: number | null
    weight: number | null
  }

  export type WordSceneRelationSumAggregateOutputType = {
    relevance: number | null
    visualScore: number | null
    weight: number | null
  }

  export type WordSceneRelationMinAggregateOutputType = {
    id: string | null
    wordId: string | null
    senseId: string | null
    sceneId: string | null
    relevance: number | null
    visualScore: number | null
    drawable: string | null
    weight: number | null
    curatedNote: string | null
    curatedGlossZh: string | null
    glossSource: string | null
    glossReviewStatus: string | null
    createdAt: Date | null
  }

  export type WordSceneRelationMaxAggregateOutputType = {
    id: string | null
    wordId: string | null
    senseId: string | null
    sceneId: string | null
    relevance: number | null
    visualScore: number | null
    drawable: string | null
    weight: number | null
    curatedNote: string | null
    curatedGlossZh: string | null
    glossSource: string | null
    glossReviewStatus: string | null
    createdAt: Date | null
  }

  export type WordSceneRelationCountAggregateOutputType = {
    id: number
    wordId: number
    senseId: number
    sceneId: number
    relevance: number
    visualScore: number
    drawable: number
    weight: number
    curatedNote: number
    curatedGlossZh: number
    glossSource: number
    glossReviewStatus: number
    createdAt: number
    _all: number
  }


  export type WordSceneRelationAvgAggregateInputType = {
    relevance?: true
    visualScore?: true
    weight?: true
  }

  export type WordSceneRelationSumAggregateInputType = {
    relevance?: true
    visualScore?: true
    weight?: true
  }

  export type WordSceneRelationMinAggregateInputType = {
    id?: true
    wordId?: true
    senseId?: true
    sceneId?: true
    relevance?: true
    visualScore?: true
    drawable?: true
    weight?: true
    curatedNote?: true
    curatedGlossZh?: true
    glossSource?: true
    glossReviewStatus?: true
    createdAt?: true
  }

  export type WordSceneRelationMaxAggregateInputType = {
    id?: true
    wordId?: true
    senseId?: true
    sceneId?: true
    relevance?: true
    visualScore?: true
    drawable?: true
    weight?: true
    curatedNote?: true
    curatedGlossZh?: true
    glossSource?: true
    glossReviewStatus?: true
    createdAt?: true
  }

  export type WordSceneRelationCountAggregateInputType = {
    id?: true
    wordId?: true
    senseId?: true
    sceneId?: true
    relevance?: true
    visualScore?: true
    drawable?: true
    weight?: true
    curatedNote?: true
    curatedGlossZh?: true
    glossSource?: true
    glossReviewStatus?: true
    createdAt?: true
    _all?: true
  }

  export type WordSceneRelationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordSceneRelation to aggregate.
     */
    where?: WordSceneRelationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSceneRelations to fetch.
     */
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WordSceneRelationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSceneRelations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSceneRelations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WordSceneRelations
    **/
    _count?: true | WordSceneRelationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WordSceneRelationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WordSceneRelationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WordSceneRelationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WordSceneRelationMaxAggregateInputType
  }

  export type GetWordSceneRelationAggregateType<T extends WordSceneRelationAggregateArgs> = {
        [P in keyof T & keyof AggregateWordSceneRelation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWordSceneRelation[P]>
      : GetScalarType<T[P], AggregateWordSceneRelation[P]>
  }




  export type WordSceneRelationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WordSceneRelationWhereInput
    orderBy?: WordSceneRelationOrderByWithAggregationInput | WordSceneRelationOrderByWithAggregationInput[]
    by: WordSceneRelationScalarFieldEnum[] | WordSceneRelationScalarFieldEnum
    having?: WordSceneRelationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WordSceneRelationCountAggregateInputType | true
    _avg?: WordSceneRelationAvgAggregateInputType
    _sum?: WordSceneRelationSumAggregateInputType
    _min?: WordSceneRelationMinAggregateInputType
    _max?: WordSceneRelationMaxAggregateInputType
  }

  export type WordSceneRelationGroupByOutputType = {
    id: string
    wordId: string
    senseId: string | null
    sceneId: string
    relevance: number
    visualScore: number
    drawable: string | null
    weight: number
    curatedNote: string | null
    curatedGlossZh: string | null
    glossSource: string | null
    glossReviewStatus: string
    createdAt: Date
    _count: WordSceneRelationCountAggregateOutputType | null
    _avg: WordSceneRelationAvgAggregateOutputType | null
    _sum: WordSceneRelationSumAggregateOutputType | null
    _min: WordSceneRelationMinAggregateOutputType | null
    _max: WordSceneRelationMaxAggregateOutputType | null
  }

  type GetWordSceneRelationGroupByPayload<T extends WordSceneRelationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WordSceneRelationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WordSceneRelationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WordSceneRelationGroupByOutputType[P]>
            : GetScalarType<T[P], WordSceneRelationGroupByOutputType[P]>
        }
      >
    >


  export type WordSceneRelationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    senseId?: boolean
    sceneId?: boolean
    relevance?: boolean
    visualScore?: boolean
    drawable?: boolean
    weight?: boolean
    curatedNote?: boolean
    curatedGlossZh?: boolean
    glossSource?: boolean
    glossReviewStatus?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | WordSceneRelation$senseArgs<ExtArgs>
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordSceneRelation"]>

  export type WordSceneRelationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wordId?: boolean
    senseId?: boolean
    sceneId?: boolean
    relevance?: boolean
    visualScore?: boolean
    drawable?: boolean
    weight?: boolean
    curatedNote?: boolean
    curatedGlossZh?: boolean
    glossSource?: boolean
    glossReviewStatus?: boolean
    createdAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | WordSceneRelation$senseArgs<ExtArgs>
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wordSceneRelation"]>

  export type WordSceneRelationSelectScalar = {
    id?: boolean
    wordId?: boolean
    senseId?: boolean
    sceneId?: boolean
    relevance?: boolean
    visualScore?: boolean
    drawable?: boolean
    weight?: boolean
    curatedNote?: boolean
    curatedGlossZh?: boolean
    glossSource?: boolean
    glossReviewStatus?: boolean
    createdAt?: boolean
  }

  export type WordSceneRelationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | WordSceneRelation$senseArgs<ExtArgs>
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }
  export type WordSceneRelationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | WordSceneRelation$senseArgs<ExtArgs>
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }

  export type $WordSceneRelationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WordSceneRelation"
    objects: {
      word: Prisma.$WordPayload<ExtArgs>
      sense: Prisma.$WordSensePayload<ExtArgs> | null
      scene: Prisma.$SceneCategoryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      wordId: string
      senseId: string | null
      sceneId: string
      relevance: number
      visualScore: number
      drawable: string | null
      weight: number
      curatedNote: string | null
      curatedGlossZh: string | null
      glossSource: string | null
      glossReviewStatus: string
      createdAt: Date
    }, ExtArgs["result"]["wordSceneRelation"]>
    composites: {}
  }

  type WordSceneRelationGetPayload<S extends boolean | null | undefined | WordSceneRelationDefaultArgs> = $Result.GetResult<Prisma.$WordSceneRelationPayload, S>

  type WordSceneRelationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WordSceneRelationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WordSceneRelationCountAggregateInputType | true
    }

  export interface WordSceneRelationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WordSceneRelation'], meta: { name: 'WordSceneRelation' } }
    /**
     * Find zero or one WordSceneRelation that matches the filter.
     * @param {WordSceneRelationFindUniqueArgs} args - Arguments to find a WordSceneRelation
     * @example
     * // Get one WordSceneRelation
     * const wordSceneRelation = await prisma.wordSceneRelation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WordSceneRelationFindUniqueArgs>(args: SelectSubset<T, WordSceneRelationFindUniqueArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one WordSceneRelation that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WordSceneRelationFindUniqueOrThrowArgs} args - Arguments to find a WordSceneRelation
     * @example
     * // Get one WordSceneRelation
     * const wordSceneRelation = await prisma.wordSceneRelation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WordSceneRelationFindUniqueOrThrowArgs>(args: SelectSubset<T, WordSceneRelationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first WordSceneRelation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationFindFirstArgs} args - Arguments to find a WordSceneRelation
     * @example
     * // Get one WordSceneRelation
     * const wordSceneRelation = await prisma.wordSceneRelation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WordSceneRelationFindFirstArgs>(args?: SelectSubset<T, WordSceneRelationFindFirstArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first WordSceneRelation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationFindFirstOrThrowArgs} args - Arguments to find a WordSceneRelation
     * @example
     * // Get one WordSceneRelation
     * const wordSceneRelation = await prisma.wordSceneRelation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WordSceneRelationFindFirstOrThrowArgs>(args?: SelectSubset<T, WordSceneRelationFindFirstOrThrowArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more WordSceneRelations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WordSceneRelations
     * const wordSceneRelations = await prisma.wordSceneRelation.findMany()
     * 
     * // Get first 10 WordSceneRelations
     * const wordSceneRelations = await prisma.wordSceneRelation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wordSceneRelationWithIdOnly = await prisma.wordSceneRelation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WordSceneRelationFindManyArgs>(args?: SelectSubset<T, WordSceneRelationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a WordSceneRelation.
     * @param {WordSceneRelationCreateArgs} args - Arguments to create a WordSceneRelation.
     * @example
     * // Create one WordSceneRelation
     * const WordSceneRelation = await prisma.wordSceneRelation.create({
     *   data: {
     *     // ... data to create a WordSceneRelation
     *   }
     * })
     * 
     */
    create<T extends WordSceneRelationCreateArgs>(args: SelectSubset<T, WordSceneRelationCreateArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many WordSceneRelations.
     * @param {WordSceneRelationCreateManyArgs} args - Arguments to create many WordSceneRelations.
     * @example
     * // Create many WordSceneRelations
     * const wordSceneRelation = await prisma.wordSceneRelation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WordSceneRelationCreateManyArgs>(args?: SelectSubset<T, WordSceneRelationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WordSceneRelations and returns the data saved in the database.
     * @param {WordSceneRelationCreateManyAndReturnArgs} args - Arguments to create many WordSceneRelations.
     * @example
     * // Create many WordSceneRelations
     * const wordSceneRelation = await prisma.wordSceneRelation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WordSceneRelations and only return the `id`
     * const wordSceneRelationWithIdOnly = await prisma.wordSceneRelation.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WordSceneRelationCreateManyAndReturnArgs>(args?: SelectSubset<T, WordSceneRelationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a WordSceneRelation.
     * @param {WordSceneRelationDeleteArgs} args - Arguments to delete one WordSceneRelation.
     * @example
     * // Delete one WordSceneRelation
     * const WordSceneRelation = await prisma.wordSceneRelation.delete({
     *   where: {
     *     // ... filter to delete one WordSceneRelation
     *   }
     * })
     * 
     */
    delete<T extends WordSceneRelationDeleteArgs>(args: SelectSubset<T, WordSceneRelationDeleteArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one WordSceneRelation.
     * @param {WordSceneRelationUpdateArgs} args - Arguments to update one WordSceneRelation.
     * @example
     * // Update one WordSceneRelation
     * const wordSceneRelation = await prisma.wordSceneRelation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WordSceneRelationUpdateArgs>(args: SelectSubset<T, WordSceneRelationUpdateArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more WordSceneRelations.
     * @param {WordSceneRelationDeleteManyArgs} args - Arguments to filter WordSceneRelations to delete.
     * @example
     * // Delete a few WordSceneRelations
     * const { count } = await prisma.wordSceneRelation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WordSceneRelationDeleteManyArgs>(args?: SelectSubset<T, WordSceneRelationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WordSceneRelations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WordSceneRelations
     * const wordSceneRelation = await prisma.wordSceneRelation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WordSceneRelationUpdateManyArgs>(args: SelectSubset<T, WordSceneRelationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WordSceneRelation.
     * @param {WordSceneRelationUpsertArgs} args - Arguments to update or create a WordSceneRelation.
     * @example
     * // Update or create a WordSceneRelation
     * const wordSceneRelation = await prisma.wordSceneRelation.upsert({
     *   create: {
     *     // ... data to create a WordSceneRelation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WordSceneRelation we want to update
     *   }
     * })
     */
    upsert<T extends WordSceneRelationUpsertArgs>(args: SelectSubset<T, WordSceneRelationUpsertArgs<ExtArgs>>): Prisma__WordSceneRelationClient<$Result.GetResult<Prisma.$WordSceneRelationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of WordSceneRelations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationCountArgs} args - Arguments to filter WordSceneRelations to count.
     * @example
     * // Count the number of WordSceneRelations
     * const count = await prisma.wordSceneRelation.count({
     *   where: {
     *     // ... the filter for the WordSceneRelations we want to count
     *   }
     * })
    **/
    count<T extends WordSceneRelationCountArgs>(
      args?: Subset<T, WordSceneRelationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WordSceneRelationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WordSceneRelation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WordSceneRelationAggregateArgs>(args: Subset<T, WordSceneRelationAggregateArgs>): Prisma.PrismaPromise<GetWordSceneRelationAggregateType<T>>

    /**
     * Group by WordSceneRelation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WordSceneRelationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WordSceneRelationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WordSceneRelationGroupByArgs['orderBy'] }
        : { orderBy?: WordSceneRelationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WordSceneRelationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWordSceneRelationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WordSceneRelation model
   */
  readonly fields: WordSceneRelationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WordSceneRelation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WordSceneRelationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    word<T extends WordDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WordDefaultArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    sense<T extends WordSceneRelation$senseArgs<ExtArgs> = {}>(args?: Subset<T, WordSceneRelation$senseArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    scene<T extends SceneCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SceneCategoryDefaultArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WordSceneRelation model
   */ 
  interface WordSceneRelationFieldRefs {
    readonly id: FieldRef<"WordSceneRelation", 'String'>
    readonly wordId: FieldRef<"WordSceneRelation", 'String'>
    readonly senseId: FieldRef<"WordSceneRelation", 'String'>
    readonly sceneId: FieldRef<"WordSceneRelation", 'String'>
    readonly relevance: FieldRef<"WordSceneRelation", 'Int'>
    readonly visualScore: FieldRef<"WordSceneRelation", 'Int'>
    readonly drawable: FieldRef<"WordSceneRelation", 'String'>
    readonly weight: FieldRef<"WordSceneRelation", 'Float'>
    readonly curatedNote: FieldRef<"WordSceneRelation", 'String'>
    readonly curatedGlossZh: FieldRef<"WordSceneRelation", 'String'>
    readonly glossSource: FieldRef<"WordSceneRelation", 'String'>
    readonly glossReviewStatus: FieldRef<"WordSceneRelation", 'String'>
    readonly createdAt: FieldRef<"WordSceneRelation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WordSceneRelation findUnique
   */
  export type WordSceneRelationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * Filter, which WordSceneRelation to fetch.
     */
    where: WordSceneRelationWhereUniqueInput
  }

  /**
   * WordSceneRelation findUniqueOrThrow
   */
  export type WordSceneRelationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * Filter, which WordSceneRelation to fetch.
     */
    where: WordSceneRelationWhereUniqueInput
  }

  /**
   * WordSceneRelation findFirst
   */
  export type WordSceneRelationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * Filter, which WordSceneRelation to fetch.
     */
    where?: WordSceneRelationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSceneRelations to fetch.
     */
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordSceneRelations.
     */
    cursor?: WordSceneRelationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSceneRelations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSceneRelations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordSceneRelations.
     */
    distinct?: WordSceneRelationScalarFieldEnum | WordSceneRelationScalarFieldEnum[]
  }

  /**
   * WordSceneRelation findFirstOrThrow
   */
  export type WordSceneRelationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * Filter, which WordSceneRelation to fetch.
     */
    where?: WordSceneRelationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSceneRelations to fetch.
     */
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WordSceneRelations.
     */
    cursor?: WordSceneRelationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSceneRelations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSceneRelations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WordSceneRelations.
     */
    distinct?: WordSceneRelationScalarFieldEnum | WordSceneRelationScalarFieldEnum[]
  }

  /**
   * WordSceneRelation findMany
   */
  export type WordSceneRelationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * Filter, which WordSceneRelations to fetch.
     */
    where?: WordSceneRelationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WordSceneRelations to fetch.
     */
    orderBy?: WordSceneRelationOrderByWithRelationInput | WordSceneRelationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WordSceneRelations.
     */
    cursor?: WordSceneRelationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WordSceneRelations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WordSceneRelations.
     */
    skip?: number
    distinct?: WordSceneRelationScalarFieldEnum | WordSceneRelationScalarFieldEnum[]
  }

  /**
   * WordSceneRelation create
   */
  export type WordSceneRelationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * The data needed to create a WordSceneRelation.
     */
    data: XOR<WordSceneRelationCreateInput, WordSceneRelationUncheckedCreateInput>
  }

  /**
   * WordSceneRelation createMany
   */
  export type WordSceneRelationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WordSceneRelations.
     */
    data: WordSceneRelationCreateManyInput | WordSceneRelationCreateManyInput[]
  }

  /**
   * WordSceneRelation createManyAndReturn
   */
  export type WordSceneRelationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many WordSceneRelations.
     */
    data: WordSceneRelationCreateManyInput | WordSceneRelationCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WordSceneRelation update
   */
  export type WordSceneRelationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * The data needed to update a WordSceneRelation.
     */
    data: XOR<WordSceneRelationUpdateInput, WordSceneRelationUncheckedUpdateInput>
    /**
     * Choose, which WordSceneRelation to update.
     */
    where: WordSceneRelationWhereUniqueInput
  }

  /**
   * WordSceneRelation updateMany
   */
  export type WordSceneRelationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WordSceneRelations.
     */
    data: XOR<WordSceneRelationUpdateManyMutationInput, WordSceneRelationUncheckedUpdateManyInput>
    /**
     * Filter which WordSceneRelations to update
     */
    where?: WordSceneRelationWhereInput
  }

  /**
   * WordSceneRelation upsert
   */
  export type WordSceneRelationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * The filter to search for the WordSceneRelation to update in case it exists.
     */
    where: WordSceneRelationWhereUniqueInput
    /**
     * In case the WordSceneRelation found by the `where` argument doesn't exist, create a new WordSceneRelation with this data.
     */
    create: XOR<WordSceneRelationCreateInput, WordSceneRelationUncheckedCreateInput>
    /**
     * In case the WordSceneRelation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WordSceneRelationUpdateInput, WordSceneRelationUncheckedUpdateInput>
  }

  /**
   * WordSceneRelation delete
   */
  export type WordSceneRelationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
    /**
     * Filter which WordSceneRelation to delete.
     */
    where: WordSceneRelationWhereUniqueInput
  }

  /**
   * WordSceneRelation deleteMany
   */
  export type WordSceneRelationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WordSceneRelations to delete
     */
    where?: WordSceneRelationWhereInput
  }

  /**
   * WordSceneRelation.sense
   */
  export type WordSceneRelation$senseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    where?: WordSenseWhereInput
  }

  /**
   * WordSceneRelation without action
   */
  export type WordSceneRelationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSceneRelation
     */
    select?: WordSceneRelationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSceneRelationInclude<ExtArgs> | null
  }


  /**
   * Model LearningRecord
   */

  export type AggregateLearningRecord = {
    _count: LearningRecordCountAggregateOutputType | null
    _avg: LearningRecordAvgAggregateOutputType | null
    _sum: LearningRecordSumAggregateOutputType | null
    _min: LearningRecordMinAggregateOutputType | null
    _max: LearningRecordMaxAggregateOutputType | null
  }

  export type LearningRecordAvgAggregateOutputType = {
    stage: number | null
    reviews: number | null
  }

  export type LearningRecordSumAggregateOutputType = {
    stage: number | null
    reviews: number | null
  }

  export type LearningRecordMinAggregateOutputType = {
    id: string | null
    userKey: string | null
    wordId: string | null
    senseKey: string | null
    senseId: string | null
    stage: number | null
    status: string | null
    reviews: number | null
    lastRatedAt: Date | null
    dueAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LearningRecordMaxAggregateOutputType = {
    id: string | null
    userKey: string | null
    wordId: string | null
    senseKey: string | null
    senseId: string | null
    stage: number | null
    status: string | null
    reviews: number | null
    lastRatedAt: Date | null
    dueAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LearningRecordCountAggregateOutputType = {
    id: number
    userKey: number
    wordId: number
    senseKey: number
    senseId: number
    stage: number
    status: number
    reviews: number
    lastRatedAt: number
    dueAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LearningRecordAvgAggregateInputType = {
    stage?: true
    reviews?: true
  }

  export type LearningRecordSumAggregateInputType = {
    stage?: true
    reviews?: true
  }

  export type LearningRecordMinAggregateInputType = {
    id?: true
    userKey?: true
    wordId?: true
    senseKey?: true
    senseId?: true
    stage?: true
    status?: true
    reviews?: true
    lastRatedAt?: true
    dueAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LearningRecordMaxAggregateInputType = {
    id?: true
    userKey?: true
    wordId?: true
    senseKey?: true
    senseId?: true
    stage?: true
    status?: true
    reviews?: true
    lastRatedAt?: true
    dueAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LearningRecordCountAggregateInputType = {
    id?: true
    userKey?: true
    wordId?: true
    senseKey?: true
    senseId?: true
    stage?: true
    status?: true
    reviews?: true
    lastRatedAt?: true
    dueAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LearningRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LearningRecord to aggregate.
     */
    where?: LearningRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LearningRecords to fetch.
     */
    orderBy?: LearningRecordOrderByWithRelationInput | LearningRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LearningRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LearningRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LearningRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LearningRecords
    **/
    _count?: true | LearningRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LearningRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LearningRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LearningRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LearningRecordMaxAggregateInputType
  }

  export type GetLearningRecordAggregateType<T extends LearningRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateLearningRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLearningRecord[P]>
      : GetScalarType<T[P], AggregateLearningRecord[P]>
  }




  export type LearningRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LearningRecordWhereInput
    orderBy?: LearningRecordOrderByWithAggregationInput | LearningRecordOrderByWithAggregationInput[]
    by: LearningRecordScalarFieldEnum[] | LearningRecordScalarFieldEnum
    having?: LearningRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LearningRecordCountAggregateInputType | true
    _avg?: LearningRecordAvgAggregateInputType
    _sum?: LearningRecordSumAggregateInputType
    _min?: LearningRecordMinAggregateInputType
    _max?: LearningRecordMaxAggregateInputType
  }

  export type LearningRecordGroupByOutputType = {
    id: string
    userKey: string
    wordId: string
    senseKey: string
    senseId: string | null
    stage: number
    status: string
    reviews: number
    lastRatedAt: Date | null
    dueAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: LearningRecordCountAggregateOutputType | null
    _avg: LearningRecordAvgAggregateOutputType | null
    _sum: LearningRecordSumAggregateOutputType | null
    _min: LearningRecordMinAggregateOutputType | null
    _max: LearningRecordMaxAggregateOutputType | null
  }

  type GetLearningRecordGroupByPayload<T extends LearningRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LearningRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LearningRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LearningRecordGroupByOutputType[P]>
            : GetScalarType<T[P], LearningRecordGroupByOutputType[P]>
        }
      >
    >


  export type LearningRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userKey?: boolean
    wordId?: boolean
    senseKey?: boolean
    senseId?: boolean
    stage?: boolean
    status?: boolean
    reviews?: boolean
    lastRatedAt?: boolean
    dueAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | LearningRecord$senseArgs<ExtArgs>
  }, ExtArgs["result"]["learningRecord"]>

  export type LearningRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userKey?: boolean
    wordId?: boolean
    senseKey?: boolean
    senseId?: boolean
    stage?: boolean
    status?: boolean
    reviews?: boolean
    lastRatedAt?: boolean
    dueAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | LearningRecord$senseArgs<ExtArgs>
  }, ExtArgs["result"]["learningRecord"]>

  export type LearningRecordSelectScalar = {
    id?: boolean
    userKey?: boolean
    wordId?: boolean
    senseKey?: boolean
    senseId?: boolean
    stage?: boolean
    status?: boolean
    reviews?: boolean
    lastRatedAt?: boolean
    dueAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LearningRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | LearningRecord$senseArgs<ExtArgs>
  }
  export type LearningRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    word?: boolean | WordDefaultArgs<ExtArgs>
    sense?: boolean | LearningRecord$senseArgs<ExtArgs>
  }

  export type $LearningRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LearningRecord"
    objects: {
      word: Prisma.$WordPayload<ExtArgs>
      sense: Prisma.$WordSensePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userKey: string
      wordId: string
      senseKey: string
      senseId: string | null
      stage: number
      status: string
      reviews: number
      lastRatedAt: Date | null
      dueAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["learningRecord"]>
    composites: {}
  }

  type LearningRecordGetPayload<S extends boolean | null | undefined | LearningRecordDefaultArgs> = $Result.GetResult<Prisma.$LearningRecordPayload, S>

  type LearningRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LearningRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LearningRecordCountAggregateInputType | true
    }

  export interface LearningRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LearningRecord'], meta: { name: 'LearningRecord' } }
    /**
     * Find zero or one LearningRecord that matches the filter.
     * @param {LearningRecordFindUniqueArgs} args - Arguments to find a LearningRecord
     * @example
     * // Get one LearningRecord
     * const learningRecord = await prisma.learningRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LearningRecordFindUniqueArgs>(args: SelectSubset<T, LearningRecordFindUniqueArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LearningRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LearningRecordFindUniqueOrThrowArgs} args - Arguments to find a LearningRecord
     * @example
     * // Get one LearningRecord
     * const learningRecord = await prisma.learningRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LearningRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, LearningRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LearningRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordFindFirstArgs} args - Arguments to find a LearningRecord
     * @example
     * // Get one LearningRecord
     * const learningRecord = await prisma.learningRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LearningRecordFindFirstArgs>(args?: SelectSubset<T, LearningRecordFindFirstArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LearningRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordFindFirstOrThrowArgs} args - Arguments to find a LearningRecord
     * @example
     * // Get one LearningRecord
     * const learningRecord = await prisma.learningRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LearningRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, LearningRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LearningRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LearningRecords
     * const learningRecords = await prisma.learningRecord.findMany()
     * 
     * // Get first 10 LearningRecords
     * const learningRecords = await prisma.learningRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const learningRecordWithIdOnly = await prisma.learningRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LearningRecordFindManyArgs>(args?: SelectSubset<T, LearningRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LearningRecord.
     * @param {LearningRecordCreateArgs} args - Arguments to create a LearningRecord.
     * @example
     * // Create one LearningRecord
     * const LearningRecord = await prisma.learningRecord.create({
     *   data: {
     *     // ... data to create a LearningRecord
     *   }
     * })
     * 
     */
    create<T extends LearningRecordCreateArgs>(args: SelectSubset<T, LearningRecordCreateArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LearningRecords.
     * @param {LearningRecordCreateManyArgs} args - Arguments to create many LearningRecords.
     * @example
     * // Create many LearningRecords
     * const learningRecord = await prisma.learningRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LearningRecordCreateManyArgs>(args?: SelectSubset<T, LearningRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LearningRecords and returns the data saved in the database.
     * @param {LearningRecordCreateManyAndReturnArgs} args - Arguments to create many LearningRecords.
     * @example
     * // Create many LearningRecords
     * const learningRecord = await prisma.learningRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LearningRecords and only return the `id`
     * const learningRecordWithIdOnly = await prisma.learningRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LearningRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, LearningRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LearningRecord.
     * @param {LearningRecordDeleteArgs} args - Arguments to delete one LearningRecord.
     * @example
     * // Delete one LearningRecord
     * const LearningRecord = await prisma.learningRecord.delete({
     *   where: {
     *     // ... filter to delete one LearningRecord
     *   }
     * })
     * 
     */
    delete<T extends LearningRecordDeleteArgs>(args: SelectSubset<T, LearningRecordDeleteArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LearningRecord.
     * @param {LearningRecordUpdateArgs} args - Arguments to update one LearningRecord.
     * @example
     * // Update one LearningRecord
     * const learningRecord = await prisma.learningRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LearningRecordUpdateArgs>(args: SelectSubset<T, LearningRecordUpdateArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LearningRecords.
     * @param {LearningRecordDeleteManyArgs} args - Arguments to filter LearningRecords to delete.
     * @example
     * // Delete a few LearningRecords
     * const { count } = await prisma.learningRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LearningRecordDeleteManyArgs>(args?: SelectSubset<T, LearningRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LearningRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LearningRecords
     * const learningRecord = await prisma.learningRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LearningRecordUpdateManyArgs>(args: SelectSubset<T, LearningRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LearningRecord.
     * @param {LearningRecordUpsertArgs} args - Arguments to update or create a LearningRecord.
     * @example
     * // Update or create a LearningRecord
     * const learningRecord = await prisma.learningRecord.upsert({
     *   create: {
     *     // ... data to create a LearningRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LearningRecord we want to update
     *   }
     * })
     */
    upsert<T extends LearningRecordUpsertArgs>(args: SelectSubset<T, LearningRecordUpsertArgs<ExtArgs>>): Prisma__LearningRecordClient<$Result.GetResult<Prisma.$LearningRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LearningRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordCountArgs} args - Arguments to filter LearningRecords to count.
     * @example
     * // Count the number of LearningRecords
     * const count = await prisma.learningRecord.count({
     *   where: {
     *     // ... the filter for the LearningRecords we want to count
     *   }
     * })
    **/
    count<T extends LearningRecordCountArgs>(
      args?: Subset<T, LearningRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LearningRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LearningRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LearningRecordAggregateArgs>(args: Subset<T, LearningRecordAggregateArgs>): Prisma.PrismaPromise<GetLearningRecordAggregateType<T>>

    /**
     * Group by LearningRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LearningRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LearningRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LearningRecordGroupByArgs['orderBy'] }
        : { orderBy?: LearningRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LearningRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLearningRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LearningRecord model
   */
  readonly fields: LearningRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LearningRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LearningRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    word<T extends WordDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WordDefaultArgs<ExtArgs>>): Prisma__WordClient<$Result.GetResult<Prisma.$WordPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    sense<T extends LearningRecord$senseArgs<ExtArgs> = {}>(args?: Subset<T, LearningRecord$senseArgs<ExtArgs>>): Prisma__WordSenseClient<$Result.GetResult<Prisma.$WordSensePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LearningRecord model
   */ 
  interface LearningRecordFieldRefs {
    readonly id: FieldRef<"LearningRecord", 'String'>
    readonly userKey: FieldRef<"LearningRecord", 'String'>
    readonly wordId: FieldRef<"LearningRecord", 'String'>
    readonly senseKey: FieldRef<"LearningRecord", 'String'>
    readonly senseId: FieldRef<"LearningRecord", 'String'>
    readonly stage: FieldRef<"LearningRecord", 'Int'>
    readonly status: FieldRef<"LearningRecord", 'String'>
    readonly reviews: FieldRef<"LearningRecord", 'Int'>
    readonly lastRatedAt: FieldRef<"LearningRecord", 'DateTime'>
    readonly dueAt: FieldRef<"LearningRecord", 'DateTime'>
    readonly createdAt: FieldRef<"LearningRecord", 'DateTime'>
    readonly updatedAt: FieldRef<"LearningRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LearningRecord findUnique
   */
  export type LearningRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * Filter, which LearningRecord to fetch.
     */
    where: LearningRecordWhereUniqueInput
  }

  /**
   * LearningRecord findUniqueOrThrow
   */
  export type LearningRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * Filter, which LearningRecord to fetch.
     */
    where: LearningRecordWhereUniqueInput
  }

  /**
   * LearningRecord findFirst
   */
  export type LearningRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * Filter, which LearningRecord to fetch.
     */
    where?: LearningRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LearningRecords to fetch.
     */
    orderBy?: LearningRecordOrderByWithRelationInput | LearningRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LearningRecords.
     */
    cursor?: LearningRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LearningRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LearningRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LearningRecords.
     */
    distinct?: LearningRecordScalarFieldEnum | LearningRecordScalarFieldEnum[]
  }

  /**
   * LearningRecord findFirstOrThrow
   */
  export type LearningRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * Filter, which LearningRecord to fetch.
     */
    where?: LearningRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LearningRecords to fetch.
     */
    orderBy?: LearningRecordOrderByWithRelationInput | LearningRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LearningRecords.
     */
    cursor?: LearningRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LearningRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LearningRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LearningRecords.
     */
    distinct?: LearningRecordScalarFieldEnum | LearningRecordScalarFieldEnum[]
  }

  /**
   * LearningRecord findMany
   */
  export type LearningRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * Filter, which LearningRecords to fetch.
     */
    where?: LearningRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LearningRecords to fetch.
     */
    orderBy?: LearningRecordOrderByWithRelationInput | LearningRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LearningRecords.
     */
    cursor?: LearningRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LearningRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LearningRecords.
     */
    skip?: number
    distinct?: LearningRecordScalarFieldEnum | LearningRecordScalarFieldEnum[]
  }

  /**
   * LearningRecord create
   */
  export type LearningRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a LearningRecord.
     */
    data: XOR<LearningRecordCreateInput, LearningRecordUncheckedCreateInput>
  }

  /**
   * LearningRecord createMany
   */
  export type LearningRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LearningRecords.
     */
    data: LearningRecordCreateManyInput | LearningRecordCreateManyInput[]
  }

  /**
   * LearningRecord createManyAndReturn
   */
  export type LearningRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LearningRecords.
     */
    data: LearningRecordCreateManyInput | LearningRecordCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LearningRecord update
   */
  export type LearningRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a LearningRecord.
     */
    data: XOR<LearningRecordUpdateInput, LearningRecordUncheckedUpdateInput>
    /**
     * Choose, which LearningRecord to update.
     */
    where: LearningRecordWhereUniqueInput
  }

  /**
   * LearningRecord updateMany
   */
  export type LearningRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LearningRecords.
     */
    data: XOR<LearningRecordUpdateManyMutationInput, LearningRecordUncheckedUpdateManyInput>
    /**
     * Filter which LearningRecords to update
     */
    where?: LearningRecordWhereInput
  }

  /**
   * LearningRecord upsert
   */
  export type LearningRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the LearningRecord to update in case it exists.
     */
    where: LearningRecordWhereUniqueInput
    /**
     * In case the LearningRecord found by the `where` argument doesn't exist, create a new LearningRecord with this data.
     */
    create: XOR<LearningRecordCreateInput, LearningRecordUncheckedCreateInput>
    /**
     * In case the LearningRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LearningRecordUpdateInput, LearningRecordUncheckedUpdateInput>
  }

  /**
   * LearningRecord delete
   */
  export type LearningRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
    /**
     * Filter which LearningRecord to delete.
     */
    where: LearningRecordWhereUniqueInput
  }

  /**
   * LearningRecord deleteMany
   */
  export type LearningRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LearningRecords to delete
     */
    where?: LearningRecordWhereInput
  }

  /**
   * LearningRecord.sense
   */
  export type LearningRecord$senseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WordSense
     */
    select?: WordSenseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WordSenseInclude<ExtArgs> | null
    where?: WordSenseWhereInput
  }

  /**
   * LearningRecord without action
   */
  export type LearningRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LearningRecord
     */
    select?: LearningRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LearningRecordInclude<ExtArgs> | null
  }


  /**
   * Model RecommendationLog
   */

  export type AggregateRecommendationLog = {
    _count: RecommendationLogCountAggregateOutputType | null
    _min: RecommendationLogMinAggregateOutputType | null
    _max: RecommendationLogMaxAggregateOutputType | null
  }

  export type RecommendationLogMinAggregateOutputType = {
    id: string | null
    userKey: string | null
    sceneId: string | null
    examSlugs: string | null
    wordIds: string | null
    createdAt: Date | null
  }

  export type RecommendationLogMaxAggregateOutputType = {
    id: string | null
    userKey: string | null
    sceneId: string | null
    examSlugs: string | null
    wordIds: string | null
    createdAt: Date | null
  }

  export type RecommendationLogCountAggregateOutputType = {
    id: number
    userKey: number
    sceneId: number
    examSlugs: number
    wordIds: number
    createdAt: number
    _all: number
  }


  export type RecommendationLogMinAggregateInputType = {
    id?: true
    userKey?: true
    sceneId?: true
    examSlugs?: true
    wordIds?: true
    createdAt?: true
  }

  export type RecommendationLogMaxAggregateInputType = {
    id?: true
    userKey?: true
    sceneId?: true
    examSlugs?: true
    wordIds?: true
    createdAt?: true
  }

  export type RecommendationLogCountAggregateInputType = {
    id?: true
    userKey?: true
    sceneId?: true
    examSlugs?: true
    wordIds?: true
    createdAt?: true
    _all?: true
  }

  export type RecommendationLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecommendationLog to aggregate.
     */
    where?: RecommendationLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecommendationLogs to fetch.
     */
    orderBy?: RecommendationLogOrderByWithRelationInput | RecommendationLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RecommendationLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecommendationLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecommendationLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RecommendationLogs
    **/
    _count?: true | RecommendationLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RecommendationLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RecommendationLogMaxAggregateInputType
  }

  export type GetRecommendationLogAggregateType<T extends RecommendationLogAggregateArgs> = {
        [P in keyof T & keyof AggregateRecommendationLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRecommendationLog[P]>
      : GetScalarType<T[P], AggregateRecommendationLog[P]>
  }




  export type RecommendationLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecommendationLogWhereInput
    orderBy?: RecommendationLogOrderByWithAggregationInput | RecommendationLogOrderByWithAggregationInput[]
    by: RecommendationLogScalarFieldEnum[] | RecommendationLogScalarFieldEnum
    having?: RecommendationLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RecommendationLogCountAggregateInputType | true
    _min?: RecommendationLogMinAggregateInputType
    _max?: RecommendationLogMaxAggregateInputType
  }

  export type RecommendationLogGroupByOutputType = {
    id: string
    userKey: string
    sceneId: string
    examSlugs: string
    wordIds: string
    createdAt: Date
    _count: RecommendationLogCountAggregateOutputType | null
    _min: RecommendationLogMinAggregateOutputType | null
    _max: RecommendationLogMaxAggregateOutputType | null
  }

  type GetRecommendationLogGroupByPayload<T extends RecommendationLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RecommendationLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RecommendationLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RecommendationLogGroupByOutputType[P]>
            : GetScalarType<T[P], RecommendationLogGroupByOutputType[P]>
        }
      >
    >


  export type RecommendationLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userKey?: boolean
    sceneId?: boolean
    examSlugs?: boolean
    wordIds?: boolean
    createdAt?: boolean
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recommendationLog"]>

  export type RecommendationLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userKey?: boolean
    sceneId?: boolean
    examSlugs?: boolean
    wordIds?: boolean
    createdAt?: boolean
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recommendationLog"]>

  export type RecommendationLogSelectScalar = {
    id?: boolean
    userKey?: boolean
    sceneId?: boolean
    examSlugs?: boolean
    wordIds?: boolean
    createdAt?: boolean
  }

  export type RecommendationLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }
  export type RecommendationLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scene?: boolean | SceneCategoryDefaultArgs<ExtArgs>
  }

  export type $RecommendationLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RecommendationLog"
    objects: {
      scene: Prisma.$SceneCategoryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userKey: string
      sceneId: string
      examSlugs: string
      wordIds: string
      createdAt: Date
    }, ExtArgs["result"]["recommendationLog"]>
    composites: {}
  }

  type RecommendationLogGetPayload<S extends boolean | null | undefined | RecommendationLogDefaultArgs> = $Result.GetResult<Prisma.$RecommendationLogPayload, S>

  type RecommendationLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RecommendationLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RecommendationLogCountAggregateInputType | true
    }

  export interface RecommendationLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RecommendationLog'], meta: { name: 'RecommendationLog' } }
    /**
     * Find zero or one RecommendationLog that matches the filter.
     * @param {RecommendationLogFindUniqueArgs} args - Arguments to find a RecommendationLog
     * @example
     * // Get one RecommendationLog
     * const recommendationLog = await prisma.recommendationLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RecommendationLogFindUniqueArgs>(args: SelectSubset<T, RecommendationLogFindUniqueArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RecommendationLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RecommendationLogFindUniqueOrThrowArgs} args - Arguments to find a RecommendationLog
     * @example
     * // Get one RecommendationLog
     * const recommendationLog = await prisma.recommendationLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RecommendationLogFindUniqueOrThrowArgs>(args: SelectSubset<T, RecommendationLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RecommendationLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogFindFirstArgs} args - Arguments to find a RecommendationLog
     * @example
     * // Get one RecommendationLog
     * const recommendationLog = await prisma.recommendationLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RecommendationLogFindFirstArgs>(args?: SelectSubset<T, RecommendationLogFindFirstArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RecommendationLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogFindFirstOrThrowArgs} args - Arguments to find a RecommendationLog
     * @example
     * // Get one RecommendationLog
     * const recommendationLog = await prisma.recommendationLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RecommendationLogFindFirstOrThrowArgs>(args?: SelectSubset<T, RecommendationLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RecommendationLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RecommendationLogs
     * const recommendationLogs = await prisma.recommendationLog.findMany()
     * 
     * // Get first 10 RecommendationLogs
     * const recommendationLogs = await prisma.recommendationLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const recommendationLogWithIdOnly = await prisma.recommendationLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RecommendationLogFindManyArgs>(args?: SelectSubset<T, RecommendationLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RecommendationLog.
     * @param {RecommendationLogCreateArgs} args - Arguments to create a RecommendationLog.
     * @example
     * // Create one RecommendationLog
     * const RecommendationLog = await prisma.recommendationLog.create({
     *   data: {
     *     // ... data to create a RecommendationLog
     *   }
     * })
     * 
     */
    create<T extends RecommendationLogCreateArgs>(args: SelectSubset<T, RecommendationLogCreateArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RecommendationLogs.
     * @param {RecommendationLogCreateManyArgs} args - Arguments to create many RecommendationLogs.
     * @example
     * // Create many RecommendationLogs
     * const recommendationLog = await prisma.recommendationLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RecommendationLogCreateManyArgs>(args?: SelectSubset<T, RecommendationLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RecommendationLogs and returns the data saved in the database.
     * @param {RecommendationLogCreateManyAndReturnArgs} args - Arguments to create many RecommendationLogs.
     * @example
     * // Create many RecommendationLogs
     * const recommendationLog = await prisma.recommendationLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RecommendationLogs and only return the `id`
     * const recommendationLogWithIdOnly = await prisma.recommendationLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RecommendationLogCreateManyAndReturnArgs>(args?: SelectSubset<T, RecommendationLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RecommendationLog.
     * @param {RecommendationLogDeleteArgs} args - Arguments to delete one RecommendationLog.
     * @example
     * // Delete one RecommendationLog
     * const RecommendationLog = await prisma.recommendationLog.delete({
     *   where: {
     *     // ... filter to delete one RecommendationLog
     *   }
     * })
     * 
     */
    delete<T extends RecommendationLogDeleteArgs>(args: SelectSubset<T, RecommendationLogDeleteArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RecommendationLog.
     * @param {RecommendationLogUpdateArgs} args - Arguments to update one RecommendationLog.
     * @example
     * // Update one RecommendationLog
     * const recommendationLog = await prisma.recommendationLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RecommendationLogUpdateArgs>(args: SelectSubset<T, RecommendationLogUpdateArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RecommendationLogs.
     * @param {RecommendationLogDeleteManyArgs} args - Arguments to filter RecommendationLogs to delete.
     * @example
     * // Delete a few RecommendationLogs
     * const { count } = await prisma.recommendationLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RecommendationLogDeleteManyArgs>(args?: SelectSubset<T, RecommendationLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RecommendationLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RecommendationLogs
     * const recommendationLog = await prisma.recommendationLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RecommendationLogUpdateManyArgs>(args: SelectSubset<T, RecommendationLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RecommendationLog.
     * @param {RecommendationLogUpsertArgs} args - Arguments to update or create a RecommendationLog.
     * @example
     * // Update or create a RecommendationLog
     * const recommendationLog = await prisma.recommendationLog.upsert({
     *   create: {
     *     // ... data to create a RecommendationLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RecommendationLog we want to update
     *   }
     * })
     */
    upsert<T extends RecommendationLogUpsertArgs>(args: SelectSubset<T, RecommendationLogUpsertArgs<ExtArgs>>): Prisma__RecommendationLogClient<$Result.GetResult<Prisma.$RecommendationLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RecommendationLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogCountArgs} args - Arguments to filter RecommendationLogs to count.
     * @example
     * // Count the number of RecommendationLogs
     * const count = await prisma.recommendationLog.count({
     *   where: {
     *     // ... the filter for the RecommendationLogs we want to count
     *   }
     * })
    **/
    count<T extends RecommendationLogCountArgs>(
      args?: Subset<T, RecommendationLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RecommendationLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RecommendationLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RecommendationLogAggregateArgs>(args: Subset<T, RecommendationLogAggregateArgs>): Prisma.PrismaPromise<GetRecommendationLogAggregateType<T>>

    /**
     * Group by RecommendationLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecommendationLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RecommendationLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RecommendationLogGroupByArgs['orderBy'] }
        : { orderBy?: RecommendationLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RecommendationLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecommendationLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RecommendationLog model
   */
  readonly fields: RecommendationLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RecommendationLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RecommendationLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scene<T extends SceneCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SceneCategoryDefaultArgs<ExtArgs>>): Prisma__SceneCategoryClient<$Result.GetResult<Prisma.$SceneCategoryPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RecommendationLog model
   */ 
  interface RecommendationLogFieldRefs {
    readonly id: FieldRef<"RecommendationLog", 'String'>
    readonly userKey: FieldRef<"RecommendationLog", 'String'>
    readonly sceneId: FieldRef<"RecommendationLog", 'String'>
    readonly examSlugs: FieldRef<"RecommendationLog", 'String'>
    readonly wordIds: FieldRef<"RecommendationLog", 'String'>
    readonly createdAt: FieldRef<"RecommendationLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RecommendationLog findUnique
   */
  export type RecommendationLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * Filter, which RecommendationLog to fetch.
     */
    where: RecommendationLogWhereUniqueInput
  }

  /**
   * RecommendationLog findUniqueOrThrow
   */
  export type RecommendationLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * Filter, which RecommendationLog to fetch.
     */
    where: RecommendationLogWhereUniqueInput
  }

  /**
   * RecommendationLog findFirst
   */
  export type RecommendationLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * Filter, which RecommendationLog to fetch.
     */
    where?: RecommendationLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecommendationLogs to fetch.
     */
    orderBy?: RecommendationLogOrderByWithRelationInput | RecommendationLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecommendationLogs.
     */
    cursor?: RecommendationLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecommendationLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecommendationLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecommendationLogs.
     */
    distinct?: RecommendationLogScalarFieldEnum | RecommendationLogScalarFieldEnum[]
  }

  /**
   * RecommendationLog findFirstOrThrow
   */
  export type RecommendationLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * Filter, which RecommendationLog to fetch.
     */
    where?: RecommendationLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecommendationLogs to fetch.
     */
    orderBy?: RecommendationLogOrderByWithRelationInput | RecommendationLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecommendationLogs.
     */
    cursor?: RecommendationLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecommendationLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecommendationLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecommendationLogs.
     */
    distinct?: RecommendationLogScalarFieldEnum | RecommendationLogScalarFieldEnum[]
  }

  /**
   * RecommendationLog findMany
   */
  export type RecommendationLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * Filter, which RecommendationLogs to fetch.
     */
    where?: RecommendationLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecommendationLogs to fetch.
     */
    orderBy?: RecommendationLogOrderByWithRelationInput | RecommendationLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RecommendationLogs.
     */
    cursor?: RecommendationLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecommendationLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecommendationLogs.
     */
    skip?: number
    distinct?: RecommendationLogScalarFieldEnum | RecommendationLogScalarFieldEnum[]
  }

  /**
   * RecommendationLog create
   */
  export type RecommendationLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * The data needed to create a RecommendationLog.
     */
    data: XOR<RecommendationLogCreateInput, RecommendationLogUncheckedCreateInput>
  }

  /**
   * RecommendationLog createMany
   */
  export type RecommendationLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RecommendationLogs.
     */
    data: RecommendationLogCreateManyInput | RecommendationLogCreateManyInput[]
  }

  /**
   * RecommendationLog createManyAndReturn
   */
  export type RecommendationLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RecommendationLogs.
     */
    data: RecommendationLogCreateManyInput | RecommendationLogCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RecommendationLog update
   */
  export type RecommendationLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * The data needed to update a RecommendationLog.
     */
    data: XOR<RecommendationLogUpdateInput, RecommendationLogUncheckedUpdateInput>
    /**
     * Choose, which RecommendationLog to update.
     */
    where: RecommendationLogWhereUniqueInput
  }

  /**
   * RecommendationLog updateMany
   */
  export type RecommendationLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RecommendationLogs.
     */
    data: XOR<RecommendationLogUpdateManyMutationInput, RecommendationLogUncheckedUpdateManyInput>
    /**
     * Filter which RecommendationLogs to update
     */
    where?: RecommendationLogWhereInput
  }

  /**
   * RecommendationLog upsert
   */
  export type RecommendationLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * The filter to search for the RecommendationLog to update in case it exists.
     */
    where: RecommendationLogWhereUniqueInput
    /**
     * In case the RecommendationLog found by the `where` argument doesn't exist, create a new RecommendationLog with this data.
     */
    create: XOR<RecommendationLogCreateInput, RecommendationLogUncheckedCreateInput>
    /**
     * In case the RecommendationLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RecommendationLogUpdateInput, RecommendationLogUncheckedUpdateInput>
  }

  /**
   * RecommendationLog delete
   */
  export type RecommendationLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
    /**
     * Filter which RecommendationLog to delete.
     */
    where: RecommendationLogWhereUniqueInput
  }

  /**
   * RecommendationLog deleteMany
   */
  export type RecommendationLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecommendationLogs to delete
     */
    where?: RecommendationLogWhereInput
  }

  /**
   * RecommendationLog without action
   */
  export type RecommendationLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecommendationLog
     */
    select?: RecommendationLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecommendationLogInclude<ExtArgs> | null
  }


  /**
   * Model SceneImportReport
   */

  export type AggregateSceneImportReport = {
    _count: SceneImportReportCountAggregateOutputType | null
    _avg: SceneImportReportAvgAggregateOutputType | null
    _sum: SceneImportReportSumAggregateOutputType | null
    _min: SceneImportReportMinAggregateOutputType | null
    _max: SceneImportReportMaxAggregateOutputType | null
  }

  export type SceneImportReportAvgAggregateOutputType = {
    curatedCount: number | null
    insertedCount: number | null
    missingCount: number | null
  }

  export type SceneImportReportSumAggregateOutputType = {
    curatedCount: number | null
    insertedCount: number | null
    missingCount: number | null
  }

  export type SceneImportReportMinAggregateOutputType = {
    id: string | null
    sceneSlug: string | null
    curatedCount: number | null
    insertedCount: number | null
    missingCount: number | null
    coverage: string | null
    gaps: string | null
    importedAt: Date | null
  }

  export type SceneImportReportMaxAggregateOutputType = {
    id: string | null
    sceneSlug: string | null
    curatedCount: number | null
    insertedCount: number | null
    missingCount: number | null
    coverage: string | null
    gaps: string | null
    importedAt: Date | null
  }

  export type SceneImportReportCountAggregateOutputType = {
    id: number
    sceneSlug: number
    curatedCount: number
    insertedCount: number
    missingCount: number
    coverage: number
    gaps: number
    importedAt: number
    _all: number
  }


  export type SceneImportReportAvgAggregateInputType = {
    curatedCount?: true
    insertedCount?: true
    missingCount?: true
  }

  export type SceneImportReportSumAggregateInputType = {
    curatedCount?: true
    insertedCount?: true
    missingCount?: true
  }

  export type SceneImportReportMinAggregateInputType = {
    id?: true
    sceneSlug?: true
    curatedCount?: true
    insertedCount?: true
    missingCount?: true
    coverage?: true
    gaps?: true
    importedAt?: true
  }

  export type SceneImportReportMaxAggregateInputType = {
    id?: true
    sceneSlug?: true
    curatedCount?: true
    insertedCount?: true
    missingCount?: true
    coverage?: true
    gaps?: true
    importedAt?: true
  }

  export type SceneImportReportCountAggregateInputType = {
    id?: true
    sceneSlug?: true
    curatedCount?: true
    insertedCount?: true
    missingCount?: true
    coverage?: true
    gaps?: true
    importedAt?: true
    _all?: true
  }

  export type SceneImportReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SceneImportReport to aggregate.
     */
    where?: SceneImportReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneImportReports to fetch.
     */
    orderBy?: SceneImportReportOrderByWithRelationInput | SceneImportReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SceneImportReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneImportReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneImportReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SceneImportReports
    **/
    _count?: true | SceneImportReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SceneImportReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SceneImportReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SceneImportReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SceneImportReportMaxAggregateInputType
  }

  export type GetSceneImportReportAggregateType<T extends SceneImportReportAggregateArgs> = {
        [P in keyof T & keyof AggregateSceneImportReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSceneImportReport[P]>
      : GetScalarType<T[P], AggregateSceneImportReport[P]>
  }




  export type SceneImportReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SceneImportReportWhereInput
    orderBy?: SceneImportReportOrderByWithAggregationInput | SceneImportReportOrderByWithAggregationInput[]
    by: SceneImportReportScalarFieldEnum[] | SceneImportReportScalarFieldEnum
    having?: SceneImportReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SceneImportReportCountAggregateInputType | true
    _avg?: SceneImportReportAvgAggregateInputType
    _sum?: SceneImportReportSumAggregateInputType
    _min?: SceneImportReportMinAggregateInputType
    _max?: SceneImportReportMaxAggregateInputType
  }

  export type SceneImportReportGroupByOutputType = {
    id: string
    sceneSlug: string
    curatedCount: number
    insertedCount: number
    missingCount: number
    coverage: string
    gaps: string
    importedAt: Date
    _count: SceneImportReportCountAggregateOutputType | null
    _avg: SceneImportReportAvgAggregateOutputType | null
    _sum: SceneImportReportSumAggregateOutputType | null
    _min: SceneImportReportMinAggregateOutputType | null
    _max: SceneImportReportMaxAggregateOutputType | null
  }

  type GetSceneImportReportGroupByPayload<T extends SceneImportReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SceneImportReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SceneImportReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SceneImportReportGroupByOutputType[P]>
            : GetScalarType<T[P], SceneImportReportGroupByOutputType[P]>
        }
      >
    >


  export type SceneImportReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sceneSlug?: boolean
    curatedCount?: boolean
    insertedCount?: boolean
    missingCount?: boolean
    coverage?: boolean
    gaps?: boolean
    importedAt?: boolean
  }, ExtArgs["result"]["sceneImportReport"]>

  export type SceneImportReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sceneSlug?: boolean
    curatedCount?: boolean
    insertedCount?: boolean
    missingCount?: boolean
    coverage?: boolean
    gaps?: boolean
    importedAt?: boolean
  }, ExtArgs["result"]["sceneImportReport"]>

  export type SceneImportReportSelectScalar = {
    id?: boolean
    sceneSlug?: boolean
    curatedCount?: boolean
    insertedCount?: boolean
    missingCount?: boolean
    coverage?: boolean
    gaps?: boolean
    importedAt?: boolean
  }


  export type $SceneImportReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SceneImportReport"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sceneSlug: string
      curatedCount: number
      insertedCount: number
      missingCount: number
      coverage: string
      gaps: string
      importedAt: Date
    }, ExtArgs["result"]["sceneImportReport"]>
    composites: {}
  }

  type SceneImportReportGetPayload<S extends boolean | null | undefined | SceneImportReportDefaultArgs> = $Result.GetResult<Prisma.$SceneImportReportPayload, S>

  type SceneImportReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SceneImportReportFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SceneImportReportCountAggregateInputType | true
    }

  export interface SceneImportReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SceneImportReport'], meta: { name: 'SceneImportReport' } }
    /**
     * Find zero or one SceneImportReport that matches the filter.
     * @param {SceneImportReportFindUniqueArgs} args - Arguments to find a SceneImportReport
     * @example
     * // Get one SceneImportReport
     * const sceneImportReport = await prisma.sceneImportReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SceneImportReportFindUniqueArgs>(args: SelectSubset<T, SceneImportReportFindUniqueArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SceneImportReport that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SceneImportReportFindUniqueOrThrowArgs} args - Arguments to find a SceneImportReport
     * @example
     * // Get one SceneImportReport
     * const sceneImportReport = await prisma.sceneImportReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SceneImportReportFindUniqueOrThrowArgs>(args: SelectSubset<T, SceneImportReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SceneImportReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportFindFirstArgs} args - Arguments to find a SceneImportReport
     * @example
     * // Get one SceneImportReport
     * const sceneImportReport = await prisma.sceneImportReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SceneImportReportFindFirstArgs>(args?: SelectSubset<T, SceneImportReportFindFirstArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SceneImportReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportFindFirstOrThrowArgs} args - Arguments to find a SceneImportReport
     * @example
     * // Get one SceneImportReport
     * const sceneImportReport = await prisma.sceneImportReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SceneImportReportFindFirstOrThrowArgs>(args?: SelectSubset<T, SceneImportReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SceneImportReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SceneImportReports
     * const sceneImportReports = await prisma.sceneImportReport.findMany()
     * 
     * // Get first 10 SceneImportReports
     * const sceneImportReports = await prisma.sceneImportReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sceneImportReportWithIdOnly = await prisma.sceneImportReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SceneImportReportFindManyArgs>(args?: SelectSubset<T, SceneImportReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SceneImportReport.
     * @param {SceneImportReportCreateArgs} args - Arguments to create a SceneImportReport.
     * @example
     * // Create one SceneImportReport
     * const SceneImportReport = await prisma.sceneImportReport.create({
     *   data: {
     *     // ... data to create a SceneImportReport
     *   }
     * })
     * 
     */
    create<T extends SceneImportReportCreateArgs>(args: SelectSubset<T, SceneImportReportCreateArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SceneImportReports.
     * @param {SceneImportReportCreateManyArgs} args - Arguments to create many SceneImportReports.
     * @example
     * // Create many SceneImportReports
     * const sceneImportReport = await prisma.sceneImportReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SceneImportReportCreateManyArgs>(args?: SelectSubset<T, SceneImportReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SceneImportReports and returns the data saved in the database.
     * @param {SceneImportReportCreateManyAndReturnArgs} args - Arguments to create many SceneImportReports.
     * @example
     * // Create many SceneImportReports
     * const sceneImportReport = await prisma.sceneImportReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SceneImportReports and only return the `id`
     * const sceneImportReportWithIdOnly = await prisma.sceneImportReport.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SceneImportReportCreateManyAndReturnArgs>(args?: SelectSubset<T, SceneImportReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SceneImportReport.
     * @param {SceneImportReportDeleteArgs} args - Arguments to delete one SceneImportReport.
     * @example
     * // Delete one SceneImportReport
     * const SceneImportReport = await prisma.sceneImportReport.delete({
     *   where: {
     *     // ... filter to delete one SceneImportReport
     *   }
     * })
     * 
     */
    delete<T extends SceneImportReportDeleteArgs>(args: SelectSubset<T, SceneImportReportDeleteArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SceneImportReport.
     * @param {SceneImportReportUpdateArgs} args - Arguments to update one SceneImportReport.
     * @example
     * // Update one SceneImportReport
     * const sceneImportReport = await prisma.sceneImportReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SceneImportReportUpdateArgs>(args: SelectSubset<T, SceneImportReportUpdateArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SceneImportReports.
     * @param {SceneImportReportDeleteManyArgs} args - Arguments to filter SceneImportReports to delete.
     * @example
     * // Delete a few SceneImportReports
     * const { count } = await prisma.sceneImportReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SceneImportReportDeleteManyArgs>(args?: SelectSubset<T, SceneImportReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SceneImportReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SceneImportReports
     * const sceneImportReport = await prisma.sceneImportReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SceneImportReportUpdateManyArgs>(args: SelectSubset<T, SceneImportReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SceneImportReport.
     * @param {SceneImportReportUpsertArgs} args - Arguments to update or create a SceneImportReport.
     * @example
     * // Update or create a SceneImportReport
     * const sceneImportReport = await prisma.sceneImportReport.upsert({
     *   create: {
     *     // ... data to create a SceneImportReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SceneImportReport we want to update
     *   }
     * })
     */
    upsert<T extends SceneImportReportUpsertArgs>(args: SelectSubset<T, SceneImportReportUpsertArgs<ExtArgs>>): Prisma__SceneImportReportClient<$Result.GetResult<Prisma.$SceneImportReportPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SceneImportReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportCountArgs} args - Arguments to filter SceneImportReports to count.
     * @example
     * // Count the number of SceneImportReports
     * const count = await prisma.sceneImportReport.count({
     *   where: {
     *     // ... the filter for the SceneImportReports we want to count
     *   }
     * })
    **/
    count<T extends SceneImportReportCountArgs>(
      args?: Subset<T, SceneImportReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SceneImportReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SceneImportReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SceneImportReportAggregateArgs>(args: Subset<T, SceneImportReportAggregateArgs>): Prisma.PrismaPromise<GetSceneImportReportAggregateType<T>>

    /**
     * Group by SceneImportReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SceneImportReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SceneImportReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SceneImportReportGroupByArgs['orderBy'] }
        : { orderBy?: SceneImportReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SceneImportReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSceneImportReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SceneImportReport model
   */
  readonly fields: SceneImportReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SceneImportReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SceneImportReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SceneImportReport model
   */ 
  interface SceneImportReportFieldRefs {
    readonly id: FieldRef<"SceneImportReport", 'String'>
    readonly sceneSlug: FieldRef<"SceneImportReport", 'String'>
    readonly curatedCount: FieldRef<"SceneImportReport", 'Int'>
    readonly insertedCount: FieldRef<"SceneImportReport", 'Int'>
    readonly missingCount: FieldRef<"SceneImportReport", 'Int'>
    readonly coverage: FieldRef<"SceneImportReport", 'String'>
    readonly gaps: FieldRef<"SceneImportReport", 'String'>
    readonly importedAt: FieldRef<"SceneImportReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SceneImportReport findUnique
   */
  export type SceneImportReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * Filter, which SceneImportReport to fetch.
     */
    where: SceneImportReportWhereUniqueInput
  }

  /**
   * SceneImportReport findUniqueOrThrow
   */
  export type SceneImportReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * Filter, which SceneImportReport to fetch.
     */
    where: SceneImportReportWhereUniqueInput
  }

  /**
   * SceneImportReport findFirst
   */
  export type SceneImportReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * Filter, which SceneImportReport to fetch.
     */
    where?: SceneImportReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneImportReports to fetch.
     */
    orderBy?: SceneImportReportOrderByWithRelationInput | SceneImportReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SceneImportReports.
     */
    cursor?: SceneImportReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneImportReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneImportReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SceneImportReports.
     */
    distinct?: SceneImportReportScalarFieldEnum | SceneImportReportScalarFieldEnum[]
  }

  /**
   * SceneImportReport findFirstOrThrow
   */
  export type SceneImportReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * Filter, which SceneImportReport to fetch.
     */
    where?: SceneImportReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneImportReports to fetch.
     */
    orderBy?: SceneImportReportOrderByWithRelationInput | SceneImportReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SceneImportReports.
     */
    cursor?: SceneImportReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneImportReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneImportReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SceneImportReports.
     */
    distinct?: SceneImportReportScalarFieldEnum | SceneImportReportScalarFieldEnum[]
  }

  /**
   * SceneImportReport findMany
   */
  export type SceneImportReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * Filter, which SceneImportReports to fetch.
     */
    where?: SceneImportReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SceneImportReports to fetch.
     */
    orderBy?: SceneImportReportOrderByWithRelationInput | SceneImportReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SceneImportReports.
     */
    cursor?: SceneImportReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SceneImportReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SceneImportReports.
     */
    skip?: number
    distinct?: SceneImportReportScalarFieldEnum | SceneImportReportScalarFieldEnum[]
  }

  /**
   * SceneImportReport create
   */
  export type SceneImportReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * The data needed to create a SceneImportReport.
     */
    data: XOR<SceneImportReportCreateInput, SceneImportReportUncheckedCreateInput>
  }

  /**
   * SceneImportReport createMany
   */
  export type SceneImportReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SceneImportReports.
     */
    data: SceneImportReportCreateManyInput | SceneImportReportCreateManyInput[]
  }

  /**
   * SceneImportReport createManyAndReturn
   */
  export type SceneImportReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SceneImportReports.
     */
    data: SceneImportReportCreateManyInput | SceneImportReportCreateManyInput[]
  }

  /**
   * SceneImportReport update
   */
  export type SceneImportReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * The data needed to update a SceneImportReport.
     */
    data: XOR<SceneImportReportUpdateInput, SceneImportReportUncheckedUpdateInput>
    /**
     * Choose, which SceneImportReport to update.
     */
    where: SceneImportReportWhereUniqueInput
  }

  /**
   * SceneImportReport updateMany
   */
  export type SceneImportReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SceneImportReports.
     */
    data: XOR<SceneImportReportUpdateManyMutationInput, SceneImportReportUncheckedUpdateManyInput>
    /**
     * Filter which SceneImportReports to update
     */
    where?: SceneImportReportWhereInput
  }

  /**
   * SceneImportReport upsert
   */
  export type SceneImportReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * The filter to search for the SceneImportReport to update in case it exists.
     */
    where: SceneImportReportWhereUniqueInput
    /**
     * In case the SceneImportReport found by the `where` argument doesn't exist, create a new SceneImportReport with this data.
     */
    create: XOR<SceneImportReportCreateInput, SceneImportReportUncheckedCreateInput>
    /**
     * In case the SceneImportReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SceneImportReportUpdateInput, SceneImportReportUncheckedUpdateInput>
  }

  /**
   * SceneImportReport delete
   */
  export type SceneImportReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
    /**
     * Filter which SceneImportReport to delete.
     */
    where: SceneImportReportWhereUniqueInput
  }

  /**
   * SceneImportReport deleteMany
   */
  export type SceneImportReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SceneImportReports to delete
     */
    where?: SceneImportReportWhereInput
  }

  /**
   * SceneImportReport without action
   */
  export type SceneImportReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SceneImportReport
     */
    select?: SceneImportReportSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const DataSourceScalarFieldEnum: {
    id: 'id',
    name: 'name',
    repoUrl: 'repoUrl',
    version: 'version',
    license: 'license',
    licenseUrl: 'licenseUrl',
    originalAuthor: 'originalAuthor',
    dataOrigin: 'dataOrigin',
    commercialStatus: 'commercialStatus',
    attribution: 'attribution',
    fieldsUsed: 'fieldsUsed',
    importedAt: 'importedAt',
    notes: 'notes'
  };

  export type DataSourceScalarFieldEnum = (typeof DataSourceScalarFieldEnum)[keyof typeof DataSourceScalarFieldEnum]


  export const WordScalarFieldEnum: {
    id: 'id',
    word: 'word',
    lemma: 'lemma',
    phoneticUk: 'phoneticUk',
    phoneticUs: 'phoneticUs',
    frequency: 'frequency',
    frequencySource: 'frequencySource',
    difficulty: 'difficulty',
    posList: 'posList',
    transRaw: 'transRaw',
    defRaw: 'defRaw',
    sourceId: 'sourceId',
    reviewStatus: 'reviewStatus',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WordScalarFieldEnum = (typeof WordScalarFieldEnum)[keyof typeof WordScalarFieldEnum]


  export const WordSenseScalarFieldEnum: {
    id: 'id',
    wordId: 'wordId',
    pos: 'pos',
    definitionEn: 'definitionEn',
    glossZh: 'glossZh',
    senseType: 'senseType',
    senseRank: 'senseRank',
    relations: 'relations',
    synsetId: 'synsetId',
    lexFile: 'lexFile',
    examples: 'examples',
    sourceId: 'sourceId',
    createdAt: 'createdAt'
  };

  export type WordSenseScalarFieldEnum = (typeof WordSenseScalarFieldEnum)[keyof typeof WordSenseScalarFieldEnum]


  export const WordFormScalarFieldEnum: {
    id: 'id',
    wordId: 'wordId',
    past: 'past',
    pastParticiple: 'pastParticiple',
    presentParticiple: 'presentParticiple',
    thirdPerson: 'thirdPerson',
    plural: 'plural',
    comparative: 'comparative',
    superlative: 'superlative',
    other: 'other',
    sourceId: 'sourceId',
    createdAt: 'createdAt'
  };

  export type WordFormScalarFieldEnum = (typeof WordFormScalarFieldEnum)[keyof typeof WordFormScalarFieldEnum]


  export const ExamCategoryScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    nameZh: 'nameZh',
    nameEn: 'nameEn',
    level: 'level',
    hasVerifiedList: 'hasVerifiedList',
    hasRealFrequency: 'hasRealFrequency',
    note: 'note'
  };

  export type ExamCategoryScalarFieldEnum = (typeof ExamCategoryScalarFieldEnum)[keyof typeof ExamCategoryScalarFieldEnum]


  export const WordExamTagScalarFieldEnum: {
    id: 'id',
    wordId: 'wordId',
    examId: 'examId',
    tagSource: 'tagSource',
    verified: 'verified',
    examFrequency: 'examFrequency',
    frequencyScope: 'frequencyScope',
    sourceId: 'sourceId',
    createdAt: 'createdAt'
  };

  export type WordExamTagScalarFieldEnum = (typeof WordExamTagScalarFieldEnum)[keyof typeof WordExamTagScalarFieldEnum]


  export const SceneCategoryScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    nameZh: 'nameZh',
    nameEn: 'nameEn',
    groupSlug: 'groupSlug',
    groupNameZh: 'groupNameZh',
    keywords: 'keywords',
    description: 'description',
    sortOrder: 'sortOrder',
    sourceId: 'sourceId',
    createdAt: 'createdAt'
  };

  export type SceneCategoryScalarFieldEnum = (typeof SceneCategoryScalarFieldEnum)[keyof typeof SceneCategoryScalarFieldEnum]


  export const WordSceneRelationScalarFieldEnum: {
    id: 'id',
    wordId: 'wordId',
    senseId: 'senseId',
    sceneId: 'sceneId',
    relevance: 'relevance',
    visualScore: 'visualScore',
    drawable: 'drawable',
    weight: 'weight',
    curatedNote: 'curatedNote',
    curatedGlossZh: 'curatedGlossZh',
    glossSource: 'glossSource',
    glossReviewStatus: 'glossReviewStatus',
    createdAt: 'createdAt'
  };

  export type WordSceneRelationScalarFieldEnum = (typeof WordSceneRelationScalarFieldEnum)[keyof typeof WordSceneRelationScalarFieldEnum]


  export const LearningRecordScalarFieldEnum: {
    id: 'id',
    userKey: 'userKey',
    wordId: 'wordId',
    senseKey: 'senseKey',
    senseId: 'senseId',
    stage: 'stage',
    status: 'status',
    reviews: 'reviews',
    lastRatedAt: 'lastRatedAt',
    dueAt: 'dueAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LearningRecordScalarFieldEnum = (typeof LearningRecordScalarFieldEnum)[keyof typeof LearningRecordScalarFieldEnum]


  export const RecommendationLogScalarFieldEnum: {
    id: 'id',
    userKey: 'userKey',
    sceneId: 'sceneId',
    examSlugs: 'examSlugs',
    wordIds: 'wordIds',
    createdAt: 'createdAt'
  };

  export type RecommendationLogScalarFieldEnum = (typeof RecommendationLogScalarFieldEnum)[keyof typeof RecommendationLogScalarFieldEnum]


  export const SceneImportReportScalarFieldEnum: {
    id: 'id',
    sceneSlug: 'sceneSlug',
    curatedCount: 'curatedCount',
    insertedCount: 'insertedCount',
    missingCount: 'missingCount',
    coverage: 'coverage',
    gaps: 'gaps',
    importedAt: 'importedAt'
  };

  export type SceneImportReportScalarFieldEnum = (typeof SceneImportReportScalarFieldEnum)[keyof typeof SceneImportReportScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type DataSourceWhereInput = {
    AND?: DataSourceWhereInput | DataSourceWhereInput[]
    OR?: DataSourceWhereInput[]
    NOT?: DataSourceWhereInput | DataSourceWhereInput[]
    id?: StringFilter<"DataSource"> | string
    name?: StringFilter<"DataSource"> | string
    repoUrl?: StringFilter<"DataSource"> | string
    version?: StringFilter<"DataSource"> | string
    license?: StringFilter<"DataSource"> | string
    licenseUrl?: StringNullableFilter<"DataSource"> | string | null
    originalAuthor?: StringFilter<"DataSource"> | string
    dataOrigin?: StringFilter<"DataSource"> | string
    commercialStatus?: StringFilter<"DataSource"> | string
    attribution?: StringFilter<"DataSource"> | string
    fieldsUsed?: StringFilter<"DataSource"> | string
    importedAt?: DateTimeFilter<"DataSource"> | Date | string
    notes?: StringNullableFilter<"DataSource"> | string | null
    words?: WordListRelationFilter
    senses?: WordSenseListRelationFilter
    forms?: WordFormListRelationFilter
    examTags?: WordExamTagListRelationFilter
    sceneNotes?: SceneCategoryListRelationFilter
  }

  export type DataSourceOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    repoUrl?: SortOrder
    version?: SortOrder
    license?: SortOrder
    licenseUrl?: SortOrderInput | SortOrder
    originalAuthor?: SortOrder
    dataOrigin?: SortOrder
    commercialStatus?: SortOrder
    attribution?: SortOrder
    fieldsUsed?: SortOrder
    importedAt?: SortOrder
    notes?: SortOrderInput | SortOrder
    words?: WordOrderByRelationAggregateInput
    senses?: WordSenseOrderByRelationAggregateInput
    forms?: WordFormOrderByRelationAggregateInput
    examTags?: WordExamTagOrderByRelationAggregateInput
    sceneNotes?: SceneCategoryOrderByRelationAggregateInput
  }

  export type DataSourceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DataSourceWhereInput | DataSourceWhereInput[]
    OR?: DataSourceWhereInput[]
    NOT?: DataSourceWhereInput | DataSourceWhereInput[]
    name?: StringFilter<"DataSource"> | string
    repoUrl?: StringFilter<"DataSource"> | string
    version?: StringFilter<"DataSource"> | string
    license?: StringFilter<"DataSource"> | string
    licenseUrl?: StringNullableFilter<"DataSource"> | string | null
    originalAuthor?: StringFilter<"DataSource"> | string
    dataOrigin?: StringFilter<"DataSource"> | string
    commercialStatus?: StringFilter<"DataSource"> | string
    attribution?: StringFilter<"DataSource"> | string
    fieldsUsed?: StringFilter<"DataSource"> | string
    importedAt?: DateTimeFilter<"DataSource"> | Date | string
    notes?: StringNullableFilter<"DataSource"> | string | null
    words?: WordListRelationFilter
    senses?: WordSenseListRelationFilter
    forms?: WordFormListRelationFilter
    examTags?: WordExamTagListRelationFilter
    sceneNotes?: SceneCategoryListRelationFilter
  }, "id">

  export type DataSourceOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    repoUrl?: SortOrder
    version?: SortOrder
    license?: SortOrder
    licenseUrl?: SortOrderInput | SortOrder
    originalAuthor?: SortOrder
    dataOrigin?: SortOrder
    commercialStatus?: SortOrder
    attribution?: SortOrder
    fieldsUsed?: SortOrder
    importedAt?: SortOrder
    notes?: SortOrderInput | SortOrder
    _count?: DataSourceCountOrderByAggregateInput
    _max?: DataSourceMaxOrderByAggregateInput
    _min?: DataSourceMinOrderByAggregateInput
  }

  export type DataSourceScalarWhereWithAggregatesInput = {
    AND?: DataSourceScalarWhereWithAggregatesInput | DataSourceScalarWhereWithAggregatesInput[]
    OR?: DataSourceScalarWhereWithAggregatesInput[]
    NOT?: DataSourceScalarWhereWithAggregatesInput | DataSourceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DataSource"> | string
    name?: StringWithAggregatesFilter<"DataSource"> | string
    repoUrl?: StringWithAggregatesFilter<"DataSource"> | string
    version?: StringWithAggregatesFilter<"DataSource"> | string
    license?: StringWithAggregatesFilter<"DataSource"> | string
    licenseUrl?: StringNullableWithAggregatesFilter<"DataSource"> | string | null
    originalAuthor?: StringWithAggregatesFilter<"DataSource"> | string
    dataOrigin?: StringWithAggregatesFilter<"DataSource"> | string
    commercialStatus?: StringWithAggregatesFilter<"DataSource"> | string
    attribution?: StringWithAggregatesFilter<"DataSource"> | string
    fieldsUsed?: StringWithAggregatesFilter<"DataSource"> | string
    importedAt?: DateTimeWithAggregatesFilter<"DataSource"> | Date | string
    notes?: StringNullableWithAggregatesFilter<"DataSource"> | string | null
  }

  export type WordWhereInput = {
    AND?: WordWhereInput | WordWhereInput[]
    OR?: WordWhereInput[]
    NOT?: WordWhereInput | WordWhereInput[]
    id?: StringFilter<"Word"> | string
    word?: StringFilter<"Word"> | string
    lemma?: StringFilter<"Word"> | string
    phoneticUk?: StringNullableFilter<"Word"> | string | null
    phoneticUs?: StringNullableFilter<"Word"> | string | null
    frequency?: IntNullableFilter<"Word"> | number | null
    frequencySource?: StringNullableFilter<"Word"> | string | null
    difficulty?: IntNullableFilter<"Word"> | number | null
    posList?: StringFilter<"Word"> | string
    transRaw?: StringNullableFilter<"Word"> | string | null
    defRaw?: StringNullableFilter<"Word"> | string | null
    sourceId?: StringFilter<"Word"> | string
    reviewStatus?: StringFilter<"Word"> | string
    createdAt?: DateTimeFilter<"Word"> | Date | string
    updatedAt?: DateTimeFilter<"Word"> | Date | string
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
    senses?: WordSenseListRelationFilter
    form?: XOR<WordFormNullableRelationFilter, WordFormWhereInput> | null
    examTags?: WordExamTagListRelationFilter
    sceneLinks?: WordSceneRelationListRelationFilter
    records?: LearningRecordListRelationFilter
  }

  export type WordOrderByWithRelationInput = {
    id?: SortOrder
    word?: SortOrder
    lemma?: SortOrder
    phoneticUk?: SortOrderInput | SortOrder
    phoneticUs?: SortOrderInput | SortOrder
    frequency?: SortOrderInput | SortOrder
    frequencySource?: SortOrderInput | SortOrder
    difficulty?: SortOrderInput | SortOrder
    posList?: SortOrder
    transRaw?: SortOrderInput | SortOrder
    defRaw?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    reviewStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    source?: DataSourceOrderByWithRelationInput
    senses?: WordSenseOrderByRelationAggregateInput
    form?: WordFormOrderByWithRelationInput
    examTags?: WordExamTagOrderByRelationAggregateInput
    sceneLinks?: WordSceneRelationOrderByRelationAggregateInput
    records?: LearningRecordOrderByRelationAggregateInput
  }

  export type WordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    lemma?: string
    AND?: WordWhereInput | WordWhereInput[]
    OR?: WordWhereInput[]
    NOT?: WordWhereInput | WordWhereInput[]
    word?: StringFilter<"Word"> | string
    phoneticUk?: StringNullableFilter<"Word"> | string | null
    phoneticUs?: StringNullableFilter<"Word"> | string | null
    frequency?: IntNullableFilter<"Word"> | number | null
    frequencySource?: StringNullableFilter<"Word"> | string | null
    difficulty?: IntNullableFilter<"Word"> | number | null
    posList?: StringFilter<"Word"> | string
    transRaw?: StringNullableFilter<"Word"> | string | null
    defRaw?: StringNullableFilter<"Word"> | string | null
    sourceId?: StringFilter<"Word"> | string
    reviewStatus?: StringFilter<"Word"> | string
    createdAt?: DateTimeFilter<"Word"> | Date | string
    updatedAt?: DateTimeFilter<"Word"> | Date | string
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
    senses?: WordSenseListRelationFilter
    form?: XOR<WordFormNullableRelationFilter, WordFormWhereInput> | null
    examTags?: WordExamTagListRelationFilter
    sceneLinks?: WordSceneRelationListRelationFilter
    records?: LearningRecordListRelationFilter
  }, "id" | "lemma">

  export type WordOrderByWithAggregationInput = {
    id?: SortOrder
    word?: SortOrder
    lemma?: SortOrder
    phoneticUk?: SortOrderInput | SortOrder
    phoneticUs?: SortOrderInput | SortOrder
    frequency?: SortOrderInput | SortOrder
    frequencySource?: SortOrderInput | SortOrder
    difficulty?: SortOrderInput | SortOrder
    posList?: SortOrder
    transRaw?: SortOrderInput | SortOrder
    defRaw?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    reviewStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WordCountOrderByAggregateInput
    _avg?: WordAvgOrderByAggregateInput
    _max?: WordMaxOrderByAggregateInput
    _min?: WordMinOrderByAggregateInput
    _sum?: WordSumOrderByAggregateInput
  }

  export type WordScalarWhereWithAggregatesInput = {
    AND?: WordScalarWhereWithAggregatesInput | WordScalarWhereWithAggregatesInput[]
    OR?: WordScalarWhereWithAggregatesInput[]
    NOT?: WordScalarWhereWithAggregatesInput | WordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Word"> | string
    word?: StringWithAggregatesFilter<"Word"> | string
    lemma?: StringWithAggregatesFilter<"Word"> | string
    phoneticUk?: StringNullableWithAggregatesFilter<"Word"> | string | null
    phoneticUs?: StringNullableWithAggregatesFilter<"Word"> | string | null
    frequency?: IntNullableWithAggregatesFilter<"Word"> | number | null
    frequencySource?: StringNullableWithAggregatesFilter<"Word"> | string | null
    difficulty?: IntNullableWithAggregatesFilter<"Word"> | number | null
    posList?: StringWithAggregatesFilter<"Word"> | string
    transRaw?: StringNullableWithAggregatesFilter<"Word"> | string | null
    defRaw?: StringNullableWithAggregatesFilter<"Word"> | string | null
    sourceId?: StringWithAggregatesFilter<"Word"> | string
    reviewStatus?: StringWithAggregatesFilter<"Word"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Word"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Word"> | Date | string
  }

  export type WordSenseWhereInput = {
    AND?: WordSenseWhereInput | WordSenseWhereInput[]
    OR?: WordSenseWhereInput[]
    NOT?: WordSenseWhereInput | WordSenseWhereInput[]
    id?: StringFilter<"WordSense"> | string
    wordId?: StringFilter<"WordSense"> | string
    pos?: StringFilter<"WordSense"> | string
    definitionEn?: StringNullableFilter<"WordSense"> | string | null
    glossZh?: StringNullableFilter<"WordSense"> | string | null
    senseType?: StringFilter<"WordSense"> | string
    senseRank?: IntFilter<"WordSense"> | number
    relations?: StringNullableFilter<"WordSense"> | string | null
    synsetId?: StringNullableFilter<"WordSense"> | string | null
    lexFile?: StringNullableFilter<"WordSense"> | string | null
    examples?: StringNullableFilter<"WordSense"> | string | null
    sourceId?: StringFilter<"WordSense"> | string
    createdAt?: DateTimeFilter<"WordSense"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
    sceneLinks?: WordSceneRelationListRelationFilter
    records?: LearningRecordListRelationFilter
  }

  export type WordSenseOrderByWithRelationInput = {
    id?: SortOrder
    wordId?: SortOrder
    pos?: SortOrder
    definitionEn?: SortOrderInput | SortOrder
    glossZh?: SortOrderInput | SortOrder
    senseType?: SortOrder
    senseRank?: SortOrder
    relations?: SortOrderInput | SortOrder
    synsetId?: SortOrderInput | SortOrder
    lexFile?: SortOrderInput | SortOrder
    examples?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
    word?: WordOrderByWithRelationInput
    source?: DataSourceOrderByWithRelationInput
    sceneLinks?: WordSceneRelationOrderByRelationAggregateInput
    records?: LearningRecordOrderByRelationAggregateInput
  }

  export type WordSenseWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    wordId_synsetId?: WordSenseWordIdSynsetIdCompoundUniqueInput
    AND?: WordSenseWhereInput | WordSenseWhereInput[]
    OR?: WordSenseWhereInput[]
    NOT?: WordSenseWhereInput | WordSenseWhereInput[]
    wordId?: StringFilter<"WordSense"> | string
    pos?: StringFilter<"WordSense"> | string
    definitionEn?: StringNullableFilter<"WordSense"> | string | null
    glossZh?: StringNullableFilter<"WordSense"> | string | null
    senseType?: StringFilter<"WordSense"> | string
    senseRank?: IntFilter<"WordSense"> | number
    relations?: StringNullableFilter<"WordSense"> | string | null
    synsetId?: StringNullableFilter<"WordSense"> | string | null
    lexFile?: StringNullableFilter<"WordSense"> | string | null
    examples?: StringNullableFilter<"WordSense"> | string | null
    sourceId?: StringFilter<"WordSense"> | string
    createdAt?: DateTimeFilter<"WordSense"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
    sceneLinks?: WordSceneRelationListRelationFilter
    records?: LearningRecordListRelationFilter
  }, "id" | "wordId_synsetId">

  export type WordSenseOrderByWithAggregationInput = {
    id?: SortOrder
    wordId?: SortOrder
    pos?: SortOrder
    definitionEn?: SortOrderInput | SortOrder
    glossZh?: SortOrderInput | SortOrder
    senseType?: SortOrder
    senseRank?: SortOrder
    relations?: SortOrderInput | SortOrder
    synsetId?: SortOrderInput | SortOrder
    lexFile?: SortOrderInput | SortOrder
    examples?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
    _count?: WordSenseCountOrderByAggregateInput
    _avg?: WordSenseAvgOrderByAggregateInput
    _max?: WordSenseMaxOrderByAggregateInput
    _min?: WordSenseMinOrderByAggregateInput
    _sum?: WordSenseSumOrderByAggregateInput
  }

  export type WordSenseScalarWhereWithAggregatesInput = {
    AND?: WordSenseScalarWhereWithAggregatesInput | WordSenseScalarWhereWithAggregatesInput[]
    OR?: WordSenseScalarWhereWithAggregatesInput[]
    NOT?: WordSenseScalarWhereWithAggregatesInput | WordSenseScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WordSense"> | string
    wordId?: StringWithAggregatesFilter<"WordSense"> | string
    pos?: StringWithAggregatesFilter<"WordSense"> | string
    definitionEn?: StringNullableWithAggregatesFilter<"WordSense"> | string | null
    glossZh?: StringNullableWithAggregatesFilter<"WordSense"> | string | null
    senseType?: StringWithAggregatesFilter<"WordSense"> | string
    senseRank?: IntWithAggregatesFilter<"WordSense"> | number
    relations?: StringNullableWithAggregatesFilter<"WordSense"> | string | null
    synsetId?: StringNullableWithAggregatesFilter<"WordSense"> | string | null
    lexFile?: StringNullableWithAggregatesFilter<"WordSense"> | string | null
    examples?: StringNullableWithAggregatesFilter<"WordSense"> | string | null
    sourceId?: StringWithAggregatesFilter<"WordSense"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WordSense"> | Date | string
  }

  export type WordFormWhereInput = {
    AND?: WordFormWhereInput | WordFormWhereInput[]
    OR?: WordFormWhereInput[]
    NOT?: WordFormWhereInput | WordFormWhereInput[]
    id?: StringFilter<"WordForm"> | string
    wordId?: StringFilter<"WordForm"> | string
    past?: StringNullableFilter<"WordForm"> | string | null
    pastParticiple?: StringNullableFilter<"WordForm"> | string | null
    presentParticiple?: StringNullableFilter<"WordForm"> | string | null
    thirdPerson?: StringNullableFilter<"WordForm"> | string | null
    plural?: StringNullableFilter<"WordForm"> | string | null
    comparative?: StringNullableFilter<"WordForm"> | string | null
    superlative?: StringNullableFilter<"WordForm"> | string | null
    other?: StringNullableFilter<"WordForm"> | string | null
    sourceId?: StringFilter<"WordForm"> | string
    createdAt?: DateTimeFilter<"WordForm"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
  }

  export type WordFormOrderByWithRelationInput = {
    id?: SortOrder
    wordId?: SortOrder
    past?: SortOrderInput | SortOrder
    pastParticiple?: SortOrderInput | SortOrder
    presentParticiple?: SortOrderInput | SortOrder
    thirdPerson?: SortOrderInput | SortOrder
    plural?: SortOrderInput | SortOrder
    comparative?: SortOrderInput | SortOrder
    superlative?: SortOrderInput | SortOrder
    other?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
    word?: WordOrderByWithRelationInput
    source?: DataSourceOrderByWithRelationInput
  }

  export type WordFormWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    wordId?: string
    AND?: WordFormWhereInput | WordFormWhereInput[]
    OR?: WordFormWhereInput[]
    NOT?: WordFormWhereInput | WordFormWhereInput[]
    past?: StringNullableFilter<"WordForm"> | string | null
    pastParticiple?: StringNullableFilter<"WordForm"> | string | null
    presentParticiple?: StringNullableFilter<"WordForm"> | string | null
    thirdPerson?: StringNullableFilter<"WordForm"> | string | null
    plural?: StringNullableFilter<"WordForm"> | string | null
    comparative?: StringNullableFilter<"WordForm"> | string | null
    superlative?: StringNullableFilter<"WordForm"> | string | null
    other?: StringNullableFilter<"WordForm"> | string | null
    sourceId?: StringFilter<"WordForm"> | string
    createdAt?: DateTimeFilter<"WordForm"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
  }, "id" | "wordId">

  export type WordFormOrderByWithAggregationInput = {
    id?: SortOrder
    wordId?: SortOrder
    past?: SortOrderInput | SortOrder
    pastParticiple?: SortOrderInput | SortOrder
    presentParticiple?: SortOrderInput | SortOrder
    thirdPerson?: SortOrderInput | SortOrder
    plural?: SortOrderInput | SortOrder
    comparative?: SortOrderInput | SortOrder
    superlative?: SortOrderInput | SortOrder
    other?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
    _count?: WordFormCountOrderByAggregateInput
    _max?: WordFormMaxOrderByAggregateInput
    _min?: WordFormMinOrderByAggregateInput
  }

  export type WordFormScalarWhereWithAggregatesInput = {
    AND?: WordFormScalarWhereWithAggregatesInput | WordFormScalarWhereWithAggregatesInput[]
    OR?: WordFormScalarWhereWithAggregatesInput[]
    NOT?: WordFormScalarWhereWithAggregatesInput | WordFormScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WordForm"> | string
    wordId?: StringWithAggregatesFilter<"WordForm"> | string
    past?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    pastParticiple?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    presentParticiple?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    thirdPerson?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    plural?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    comparative?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    superlative?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    other?: StringNullableWithAggregatesFilter<"WordForm"> | string | null
    sourceId?: StringWithAggregatesFilter<"WordForm"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WordForm"> | Date | string
  }

  export type ExamCategoryWhereInput = {
    AND?: ExamCategoryWhereInput | ExamCategoryWhereInput[]
    OR?: ExamCategoryWhereInput[]
    NOT?: ExamCategoryWhereInput | ExamCategoryWhereInput[]
    id?: StringFilter<"ExamCategory"> | string
    slug?: StringFilter<"ExamCategory"> | string
    nameZh?: StringFilter<"ExamCategory"> | string
    nameEn?: StringFilter<"ExamCategory"> | string
    level?: IntFilter<"ExamCategory"> | number
    hasVerifiedList?: BoolFilter<"ExamCategory"> | boolean
    hasRealFrequency?: BoolFilter<"ExamCategory"> | boolean
    note?: StringNullableFilter<"ExamCategory"> | string | null
    tags?: WordExamTagListRelationFilter
  }

  export type ExamCategoryOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    level?: SortOrder
    hasVerifiedList?: SortOrder
    hasRealFrequency?: SortOrder
    note?: SortOrderInput | SortOrder
    tags?: WordExamTagOrderByRelationAggregateInput
  }

  export type ExamCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: ExamCategoryWhereInput | ExamCategoryWhereInput[]
    OR?: ExamCategoryWhereInput[]
    NOT?: ExamCategoryWhereInput | ExamCategoryWhereInput[]
    nameZh?: StringFilter<"ExamCategory"> | string
    nameEn?: StringFilter<"ExamCategory"> | string
    level?: IntFilter<"ExamCategory"> | number
    hasVerifiedList?: BoolFilter<"ExamCategory"> | boolean
    hasRealFrequency?: BoolFilter<"ExamCategory"> | boolean
    note?: StringNullableFilter<"ExamCategory"> | string | null
    tags?: WordExamTagListRelationFilter
  }, "id" | "slug">

  export type ExamCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    level?: SortOrder
    hasVerifiedList?: SortOrder
    hasRealFrequency?: SortOrder
    note?: SortOrderInput | SortOrder
    _count?: ExamCategoryCountOrderByAggregateInput
    _avg?: ExamCategoryAvgOrderByAggregateInput
    _max?: ExamCategoryMaxOrderByAggregateInput
    _min?: ExamCategoryMinOrderByAggregateInput
    _sum?: ExamCategorySumOrderByAggregateInput
  }

  export type ExamCategoryScalarWhereWithAggregatesInput = {
    AND?: ExamCategoryScalarWhereWithAggregatesInput | ExamCategoryScalarWhereWithAggregatesInput[]
    OR?: ExamCategoryScalarWhereWithAggregatesInput[]
    NOT?: ExamCategoryScalarWhereWithAggregatesInput | ExamCategoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExamCategory"> | string
    slug?: StringWithAggregatesFilter<"ExamCategory"> | string
    nameZh?: StringWithAggregatesFilter<"ExamCategory"> | string
    nameEn?: StringWithAggregatesFilter<"ExamCategory"> | string
    level?: IntWithAggregatesFilter<"ExamCategory"> | number
    hasVerifiedList?: BoolWithAggregatesFilter<"ExamCategory"> | boolean
    hasRealFrequency?: BoolWithAggregatesFilter<"ExamCategory"> | boolean
    note?: StringNullableWithAggregatesFilter<"ExamCategory"> | string | null
  }

  export type WordExamTagWhereInput = {
    AND?: WordExamTagWhereInput | WordExamTagWhereInput[]
    OR?: WordExamTagWhereInput[]
    NOT?: WordExamTagWhereInput | WordExamTagWhereInput[]
    id?: StringFilter<"WordExamTag"> | string
    wordId?: StringFilter<"WordExamTag"> | string
    examId?: StringFilter<"WordExamTag"> | string
    tagSource?: StringFilter<"WordExamTag"> | string
    verified?: BoolFilter<"WordExamTag"> | boolean
    examFrequency?: IntNullableFilter<"WordExamTag"> | number | null
    frequencyScope?: StringNullableFilter<"WordExamTag"> | string | null
    sourceId?: StringFilter<"WordExamTag"> | string
    createdAt?: DateTimeFilter<"WordExamTag"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    exam?: XOR<ExamCategoryRelationFilter, ExamCategoryWhereInput>
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
  }

  export type WordExamTagOrderByWithRelationInput = {
    id?: SortOrder
    wordId?: SortOrder
    examId?: SortOrder
    tagSource?: SortOrder
    verified?: SortOrder
    examFrequency?: SortOrderInput | SortOrder
    frequencyScope?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
    word?: WordOrderByWithRelationInput
    exam?: ExamCategoryOrderByWithRelationInput
    source?: DataSourceOrderByWithRelationInput
  }

  export type WordExamTagWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    wordId_examId_tagSource?: WordExamTagWordIdExamIdTagSourceCompoundUniqueInput
    AND?: WordExamTagWhereInput | WordExamTagWhereInput[]
    OR?: WordExamTagWhereInput[]
    NOT?: WordExamTagWhereInput | WordExamTagWhereInput[]
    wordId?: StringFilter<"WordExamTag"> | string
    examId?: StringFilter<"WordExamTag"> | string
    tagSource?: StringFilter<"WordExamTag"> | string
    verified?: BoolFilter<"WordExamTag"> | boolean
    examFrequency?: IntNullableFilter<"WordExamTag"> | number | null
    frequencyScope?: StringNullableFilter<"WordExamTag"> | string | null
    sourceId?: StringFilter<"WordExamTag"> | string
    createdAt?: DateTimeFilter<"WordExamTag"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    exam?: XOR<ExamCategoryRelationFilter, ExamCategoryWhereInput>
    source?: XOR<DataSourceRelationFilter, DataSourceWhereInput>
  }, "id" | "wordId_examId_tagSource">

  export type WordExamTagOrderByWithAggregationInput = {
    id?: SortOrder
    wordId?: SortOrder
    examId?: SortOrder
    tagSource?: SortOrder
    verified?: SortOrder
    examFrequency?: SortOrderInput | SortOrder
    frequencyScope?: SortOrderInput | SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
    _count?: WordExamTagCountOrderByAggregateInput
    _avg?: WordExamTagAvgOrderByAggregateInput
    _max?: WordExamTagMaxOrderByAggregateInput
    _min?: WordExamTagMinOrderByAggregateInput
    _sum?: WordExamTagSumOrderByAggregateInput
  }

  export type WordExamTagScalarWhereWithAggregatesInput = {
    AND?: WordExamTagScalarWhereWithAggregatesInput | WordExamTagScalarWhereWithAggregatesInput[]
    OR?: WordExamTagScalarWhereWithAggregatesInput[]
    NOT?: WordExamTagScalarWhereWithAggregatesInput | WordExamTagScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WordExamTag"> | string
    wordId?: StringWithAggregatesFilter<"WordExamTag"> | string
    examId?: StringWithAggregatesFilter<"WordExamTag"> | string
    tagSource?: StringWithAggregatesFilter<"WordExamTag"> | string
    verified?: BoolWithAggregatesFilter<"WordExamTag"> | boolean
    examFrequency?: IntNullableWithAggregatesFilter<"WordExamTag"> | number | null
    frequencyScope?: StringNullableWithAggregatesFilter<"WordExamTag"> | string | null
    sourceId?: StringWithAggregatesFilter<"WordExamTag"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WordExamTag"> | Date | string
  }

  export type SceneCategoryWhereInput = {
    AND?: SceneCategoryWhereInput | SceneCategoryWhereInput[]
    OR?: SceneCategoryWhereInput[]
    NOT?: SceneCategoryWhereInput | SceneCategoryWhereInput[]
    id?: StringFilter<"SceneCategory"> | string
    slug?: StringFilter<"SceneCategory"> | string
    nameZh?: StringFilter<"SceneCategory"> | string
    nameEn?: StringFilter<"SceneCategory"> | string
    groupSlug?: StringFilter<"SceneCategory"> | string
    groupNameZh?: StringFilter<"SceneCategory"> | string
    keywords?: StringFilter<"SceneCategory"> | string
    description?: StringFilter<"SceneCategory"> | string
    sortOrder?: IntFilter<"SceneCategory"> | number
    sourceId?: StringNullableFilter<"SceneCategory"> | string | null
    createdAt?: DateTimeFilter<"SceneCategory"> | Date | string
    source?: XOR<DataSourceNullableRelationFilter, DataSourceWhereInput> | null
    words?: WordSceneRelationListRelationFilter
    logs?: RecommendationLogListRelationFilter
  }

  export type SceneCategoryOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    groupSlug?: SortOrder
    groupNameZh?: SortOrder
    keywords?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    sourceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    source?: DataSourceOrderByWithRelationInput
    words?: WordSceneRelationOrderByRelationAggregateInput
    logs?: RecommendationLogOrderByRelationAggregateInput
  }

  export type SceneCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: SceneCategoryWhereInput | SceneCategoryWhereInput[]
    OR?: SceneCategoryWhereInput[]
    NOT?: SceneCategoryWhereInput | SceneCategoryWhereInput[]
    nameZh?: StringFilter<"SceneCategory"> | string
    nameEn?: StringFilter<"SceneCategory"> | string
    groupSlug?: StringFilter<"SceneCategory"> | string
    groupNameZh?: StringFilter<"SceneCategory"> | string
    keywords?: StringFilter<"SceneCategory"> | string
    description?: StringFilter<"SceneCategory"> | string
    sortOrder?: IntFilter<"SceneCategory"> | number
    sourceId?: StringNullableFilter<"SceneCategory"> | string | null
    createdAt?: DateTimeFilter<"SceneCategory"> | Date | string
    source?: XOR<DataSourceNullableRelationFilter, DataSourceWhereInput> | null
    words?: WordSceneRelationListRelationFilter
    logs?: RecommendationLogListRelationFilter
  }, "id" | "slug">

  export type SceneCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    groupSlug?: SortOrder
    groupNameZh?: SortOrder
    keywords?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    sourceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: SceneCategoryCountOrderByAggregateInput
    _avg?: SceneCategoryAvgOrderByAggregateInput
    _max?: SceneCategoryMaxOrderByAggregateInput
    _min?: SceneCategoryMinOrderByAggregateInput
    _sum?: SceneCategorySumOrderByAggregateInput
  }

  export type SceneCategoryScalarWhereWithAggregatesInput = {
    AND?: SceneCategoryScalarWhereWithAggregatesInput | SceneCategoryScalarWhereWithAggregatesInput[]
    OR?: SceneCategoryScalarWhereWithAggregatesInput[]
    NOT?: SceneCategoryScalarWhereWithAggregatesInput | SceneCategoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SceneCategory"> | string
    slug?: StringWithAggregatesFilter<"SceneCategory"> | string
    nameZh?: StringWithAggregatesFilter<"SceneCategory"> | string
    nameEn?: StringWithAggregatesFilter<"SceneCategory"> | string
    groupSlug?: StringWithAggregatesFilter<"SceneCategory"> | string
    groupNameZh?: StringWithAggregatesFilter<"SceneCategory"> | string
    keywords?: StringWithAggregatesFilter<"SceneCategory"> | string
    description?: StringWithAggregatesFilter<"SceneCategory"> | string
    sortOrder?: IntWithAggregatesFilter<"SceneCategory"> | number
    sourceId?: StringNullableWithAggregatesFilter<"SceneCategory"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SceneCategory"> | Date | string
  }

  export type WordSceneRelationWhereInput = {
    AND?: WordSceneRelationWhereInput | WordSceneRelationWhereInput[]
    OR?: WordSceneRelationWhereInput[]
    NOT?: WordSceneRelationWhereInput | WordSceneRelationWhereInput[]
    id?: StringFilter<"WordSceneRelation"> | string
    wordId?: StringFilter<"WordSceneRelation"> | string
    senseId?: StringNullableFilter<"WordSceneRelation"> | string | null
    sceneId?: StringFilter<"WordSceneRelation"> | string
    relevance?: IntFilter<"WordSceneRelation"> | number
    visualScore?: IntFilter<"WordSceneRelation"> | number
    drawable?: StringNullableFilter<"WordSceneRelation"> | string | null
    weight?: FloatFilter<"WordSceneRelation"> | number
    curatedNote?: StringNullableFilter<"WordSceneRelation"> | string | null
    curatedGlossZh?: StringNullableFilter<"WordSceneRelation"> | string | null
    glossSource?: StringNullableFilter<"WordSceneRelation"> | string | null
    glossReviewStatus?: StringFilter<"WordSceneRelation"> | string
    createdAt?: DateTimeFilter<"WordSceneRelation"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    sense?: XOR<WordSenseNullableRelationFilter, WordSenseWhereInput> | null
    scene?: XOR<SceneCategoryRelationFilter, SceneCategoryWhereInput>
  }

  export type WordSceneRelationOrderByWithRelationInput = {
    id?: SortOrder
    wordId?: SortOrder
    senseId?: SortOrderInput | SortOrder
    sceneId?: SortOrder
    relevance?: SortOrder
    visualScore?: SortOrder
    drawable?: SortOrderInput | SortOrder
    weight?: SortOrder
    curatedNote?: SortOrderInput | SortOrder
    curatedGlossZh?: SortOrderInput | SortOrder
    glossSource?: SortOrderInput | SortOrder
    glossReviewStatus?: SortOrder
    createdAt?: SortOrder
    word?: WordOrderByWithRelationInput
    sense?: WordSenseOrderByWithRelationInput
    scene?: SceneCategoryOrderByWithRelationInput
  }

  export type WordSceneRelationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    wordId_sceneId?: WordSceneRelationWordIdSceneIdCompoundUniqueInput
    AND?: WordSceneRelationWhereInput | WordSceneRelationWhereInput[]
    OR?: WordSceneRelationWhereInput[]
    NOT?: WordSceneRelationWhereInput | WordSceneRelationWhereInput[]
    wordId?: StringFilter<"WordSceneRelation"> | string
    senseId?: StringNullableFilter<"WordSceneRelation"> | string | null
    sceneId?: StringFilter<"WordSceneRelation"> | string
    relevance?: IntFilter<"WordSceneRelation"> | number
    visualScore?: IntFilter<"WordSceneRelation"> | number
    drawable?: StringNullableFilter<"WordSceneRelation"> | string | null
    weight?: FloatFilter<"WordSceneRelation"> | number
    curatedNote?: StringNullableFilter<"WordSceneRelation"> | string | null
    curatedGlossZh?: StringNullableFilter<"WordSceneRelation"> | string | null
    glossSource?: StringNullableFilter<"WordSceneRelation"> | string | null
    glossReviewStatus?: StringFilter<"WordSceneRelation"> | string
    createdAt?: DateTimeFilter<"WordSceneRelation"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    sense?: XOR<WordSenseNullableRelationFilter, WordSenseWhereInput> | null
    scene?: XOR<SceneCategoryRelationFilter, SceneCategoryWhereInput>
  }, "id" | "wordId_sceneId">

  export type WordSceneRelationOrderByWithAggregationInput = {
    id?: SortOrder
    wordId?: SortOrder
    senseId?: SortOrderInput | SortOrder
    sceneId?: SortOrder
    relevance?: SortOrder
    visualScore?: SortOrder
    drawable?: SortOrderInput | SortOrder
    weight?: SortOrder
    curatedNote?: SortOrderInput | SortOrder
    curatedGlossZh?: SortOrderInput | SortOrder
    glossSource?: SortOrderInput | SortOrder
    glossReviewStatus?: SortOrder
    createdAt?: SortOrder
    _count?: WordSceneRelationCountOrderByAggregateInput
    _avg?: WordSceneRelationAvgOrderByAggregateInput
    _max?: WordSceneRelationMaxOrderByAggregateInput
    _min?: WordSceneRelationMinOrderByAggregateInput
    _sum?: WordSceneRelationSumOrderByAggregateInput
  }

  export type WordSceneRelationScalarWhereWithAggregatesInput = {
    AND?: WordSceneRelationScalarWhereWithAggregatesInput | WordSceneRelationScalarWhereWithAggregatesInput[]
    OR?: WordSceneRelationScalarWhereWithAggregatesInput[]
    NOT?: WordSceneRelationScalarWhereWithAggregatesInput | WordSceneRelationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WordSceneRelation"> | string
    wordId?: StringWithAggregatesFilter<"WordSceneRelation"> | string
    senseId?: StringNullableWithAggregatesFilter<"WordSceneRelation"> | string | null
    sceneId?: StringWithAggregatesFilter<"WordSceneRelation"> | string
    relevance?: IntWithAggregatesFilter<"WordSceneRelation"> | number
    visualScore?: IntWithAggregatesFilter<"WordSceneRelation"> | number
    drawable?: StringNullableWithAggregatesFilter<"WordSceneRelation"> | string | null
    weight?: FloatWithAggregatesFilter<"WordSceneRelation"> | number
    curatedNote?: StringNullableWithAggregatesFilter<"WordSceneRelation"> | string | null
    curatedGlossZh?: StringNullableWithAggregatesFilter<"WordSceneRelation"> | string | null
    glossSource?: StringNullableWithAggregatesFilter<"WordSceneRelation"> | string | null
    glossReviewStatus?: StringWithAggregatesFilter<"WordSceneRelation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WordSceneRelation"> | Date | string
  }

  export type LearningRecordWhereInput = {
    AND?: LearningRecordWhereInput | LearningRecordWhereInput[]
    OR?: LearningRecordWhereInput[]
    NOT?: LearningRecordWhereInput | LearningRecordWhereInput[]
    id?: StringFilter<"LearningRecord"> | string
    userKey?: StringFilter<"LearningRecord"> | string
    wordId?: StringFilter<"LearningRecord"> | string
    senseKey?: StringFilter<"LearningRecord"> | string
    senseId?: StringNullableFilter<"LearningRecord"> | string | null
    stage?: IntFilter<"LearningRecord"> | number
    status?: StringFilter<"LearningRecord"> | string
    reviews?: IntFilter<"LearningRecord"> | number
    lastRatedAt?: DateTimeNullableFilter<"LearningRecord"> | Date | string | null
    dueAt?: DateTimeNullableFilter<"LearningRecord"> | Date | string | null
    createdAt?: DateTimeFilter<"LearningRecord"> | Date | string
    updatedAt?: DateTimeFilter<"LearningRecord"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    sense?: XOR<WordSenseNullableRelationFilter, WordSenseWhereInput> | null
  }

  export type LearningRecordOrderByWithRelationInput = {
    id?: SortOrder
    userKey?: SortOrder
    wordId?: SortOrder
    senseKey?: SortOrder
    senseId?: SortOrderInput | SortOrder
    stage?: SortOrder
    status?: SortOrder
    reviews?: SortOrder
    lastRatedAt?: SortOrderInput | SortOrder
    dueAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    word?: WordOrderByWithRelationInput
    sense?: WordSenseOrderByWithRelationInput
  }

  export type LearningRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userKey_wordId_senseKey?: LearningRecordUserKeyWordIdSenseKeyCompoundUniqueInput
    AND?: LearningRecordWhereInput | LearningRecordWhereInput[]
    OR?: LearningRecordWhereInput[]
    NOT?: LearningRecordWhereInput | LearningRecordWhereInput[]
    userKey?: StringFilter<"LearningRecord"> | string
    wordId?: StringFilter<"LearningRecord"> | string
    senseKey?: StringFilter<"LearningRecord"> | string
    senseId?: StringNullableFilter<"LearningRecord"> | string | null
    stage?: IntFilter<"LearningRecord"> | number
    status?: StringFilter<"LearningRecord"> | string
    reviews?: IntFilter<"LearningRecord"> | number
    lastRatedAt?: DateTimeNullableFilter<"LearningRecord"> | Date | string | null
    dueAt?: DateTimeNullableFilter<"LearningRecord"> | Date | string | null
    createdAt?: DateTimeFilter<"LearningRecord"> | Date | string
    updatedAt?: DateTimeFilter<"LearningRecord"> | Date | string
    word?: XOR<WordRelationFilter, WordWhereInput>
    sense?: XOR<WordSenseNullableRelationFilter, WordSenseWhereInput> | null
  }, "id" | "userKey_wordId_senseKey">

  export type LearningRecordOrderByWithAggregationInput = {
    id?: SortOrder
    userKey?: SortOrder
    wordId?: SortOrder
    senseKey?: SortOrder
    senseId?: SortOrderInput | SortOrder
    stage?: SortOrder
    status?: SortOrder
    reviews?: SortOrder
    lastRatedAt?: SortOrderInput | SortOrder
    dueAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LearningRecordCountOrderByAggregateInput
    _avg?: LearningRecordAvgOrderByAggregateInput
    _max?: LearningRecordMaxOrderByAggregateInput
    _min?: LearningRecordMinOrderByAggregateInput
    _sum?: LearningRecordSumOrderByAggregateInput
  }

  export type LearningRecordScalarWhereWithAggregatesInput = {
    AND?: LearningRecordScalarWhereWithAggregatesInput | LearningRecordScalarWhereWithAggregatesInput[]
    OR?: LearningRecordScalarWhereWithAggregatesInput[]
    NOT?: LearningRecordScalarWhereWithAggregatesInput | LearningRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LearningRecord"> | string
    userKey?: StringWithAggregatesFilter<"LearningRecord"> | string
    wordId?: StringWithAggregatesFilter<"LearningRecord"> | string
    senseKey?: StringWithAggregatesFilter<"LearningRecord"> | string
    senseId?: StringNullableWithAggregatesFilter<"LearningRecord"> | string | null
    stage?: IntWithAggregatesFilter<"LearningRecord"> | number
    status?: StringWithAggregatesFilter<"LearningRecord"> | string
    reviews?: IntWithAggregatesFilter<"LearningRecord"> | number
    lastRatedAt?: DateTimeNullableWithAggregatesFilter<"LearningRecord"> | Date | string | null
    dueAt?: DateTimeNullableWithAggregatesFilter<"LearningRecord"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LearningRecord"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LearningRecord"> | Date | string
  }

  export type RecommendationLogWhereInput = {
    AND?: RecommendationLogWhereInput | RecommendationLogWhereInput[]
    OR?: RecommendationLogWhereInput[]
    NOT?: RecommendationLogWhereInput | RecommendationLogWhereInput[]
    id?: StringFilter<"RecommendationLog"> | string
    userKey?: StringFilter<"RecommendationLog"> | string
    sceneId?: StringFilter<"RecommendationLog"> | string
    examSlugs?: StringFilter<"RecommendationLog"> | string
    wordIds?: StringFilter<"RecommendationLog"> | string
    createdAt?: DateTimeFilter<"RecommendationLog"> | Date | string
    scene?: XOR<SceneCategoryRelationFilter, SceneCategoryWhereInput>
  }

  export type RecommendationLogOrderByWithRelationInput = {
    id?: SortOrder
    userKey?: SortOrder
    sceneId?: SortOrder
    examSlugs?: SortOrder
    wordIds?: SortOrder
    createdAt?: SortOrder
    scene?: SceneCategoryOrderByWithRelationInput
  }

  export type RecommendationLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RecommendationLogWhereInput | RecommendationLogWhereInput[]
    OR?: RecommendationLogWhereInput[]
    NOT?: RecommendationLogWhereInput | RecommendationLogWhereInput[]
    userKey?: StringFilter<"RecommendationLog"> | string
    sceneId?: StringFilter<"RecommendationLog"> | string
    examSlugs?: StringFilter<"RecommendationLog"> | string
    wordIds?: StringFilter<"RecommendationLog"> | string
    createdAt?: DateTimeFilter<"RecommendationLog"> | Date | string
    scene?: XOR<SceneCategoryRelationFilter, SceneCategoryWhereInput>
  }, "id">

  export type RecommendationLogOrderByWithAggregationInput = {
    id?: SortOrder
    userKey?: SortOrder
    sceneId?: SortOrder
    examSlugs?: SortOrder
    wordIds?: SortOrder
    createdAt?: SortOrder
    _count?: RecommendationLogCountOrderByAggregateInput
    _max?: RecommendationLogMaxOrderByAggregateInput
    _min?: RecommendationLogMinOrderByAggregateInput
  }

  export type RecommendationLogScalarWhereWithAggregatesInput = {
    AND?: RecommendationLogScalarWhereWithAggregatesInput | RecommendationLogScalarWhereWithAggregatesInput[]
    OR?: RecommendationLogScalarWhereWithAggregatesInput[]
    NOT?: RecommendationLogScalarWhereWithAggregatesInput | RecommendationLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RecommendationLog"> | string
    userKey?: StringWithAggregatesFilter<"RecommendationLog"> | string
    sceneId?: StringWithAggregatesFilter<"RecommendationLog"> | string
    examSlugs?: StringWithAggregatesFilter<"RecommendationLog"> | string
    wordIds?: StringWithAggregatesFilter<"RecommendationLog"> | string
    createdAt?: DateTimeWithAggregatesFilter<"RecommendationLog"> | Date | string
  }

  export type SceneImportReportWhereInput = {
    AND?: SceneImportReportWhereInput | SceneImportReportWhereInput[]
    OR?: SceneImportReportWhereInput[]
    NOT?: SceneImportReportWhereInput | SceneImportReportWhereInput[]
    id?: StringFilter<"SceneImportReport"> | string
    sceneSlug?: StringFilter<"SceneImportReport"> | string
    curatedCount?: IntFilter<"SceneImportReport"> | number
    insertedCount?: IntFilter<"SceneImportReport"> | number
    missingCount?: IntFilter<"SceneImportReport"> | number
    coverage?: StringFilter<"SceneImportReport"> | string
    gaps?: StringFilter<"SceneImportReport"> | string
    importedAt?: DateTimeFilter<"SceneImportReport"> | Date | string
  }

  export type SceneImportReportOrderByWithRelationInput = {
    id?: SortOrder
    sceneSlug?: SortOrder
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
    coverage?: SortOrder
    gaps?: SortOrder
    importedAt?: SortOrder
  }

  export type SceneImportReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SceneImportReportWhereInput | SceneImportReportWhereInput[]
    OR?: SceneImportReportWhereInput[]
    NOT?: SceneImportReportWhereInput | SceneImportReportWhereInput[]
    sceneSlug?: StringFilter<"SceneImportReport"> | string
    curatedCount?: IntFilter<"SceneImportReport"> | number
    insertedCount?: IntFilter<"SceneImportReport"> | number
    missingCount?: IntFilter<"SceneImportReport"> | number
    coverage?: StringFilter<"SceneImportReport"> | string
    gaps?: StringFilter<"SceneImportReport"> | string
    importedAt?: DateTimeFilter<"SceneImportReport"> | Date | string
  }, "id">

  export type SceneImportReportOrderByWithAggregationInput = {
    id?: SortOrder
    sceneSlug?: SortOrder
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
    coverage?: SortOrder
    gaps?: SortOrder
    importedAt?: SortOrder
    _count?: SceneImportReportCountOrderByAggregateInput
    _avg?: SceneImportReportAvgOrderByAggregateInput
    _max?: SceneImportReportMaxOrderByAggregateInput
    _min?: SceneImportReportMinOrderByAggregateInput
    _sum?: SceneImportReportSumOrderByAggregateInput
  }

  export type SceneImportReportScalarWhereWithAggregatesInput = {
    AND?: SceneImportReportScalarWhereWithAggregatesInput | SceneImportReportScalarWhereWithAggregatesInput[]
    OR?: SceneImportReportScalarWhereWithAggregatesInput[]
    NOT?: SceneImportReportScalarWhereWithAggregatesInput | SceneImportReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SceneImportReport"> | string
    sceneSlug?: StringWithAggregatesFilter<"SceneImportReport"> | string
    curatedCount?: IntWithAggregatesFilter<"SceneImportReport"> | number
    insertedCount?: IntWithAggregatesFilter<"SceneImportReport"> | number
    missingCount?: IntWithAggregatesFilter<"SceneImportReport"> | number
    coverage?: StringWithAggregatesFilter<"SceneImportReport"> | string
    gaps?: StringWithAggregatesFilter<"SceneImportReport"> | string
    importedAt?: DateTimeWithAggregatesFilter<"SceneImportReport"> | Date | string
  }

  export type DataSourceCreateInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordCreateNestedManyWithoutSourceInput
    senses?: WordSenseCreateNestedManyWithoutSourceInput
    forms?: WordFormCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUncheckedCreateInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordUncheckedCreateNestedManyWithoutSourceInput
    senses?: WordSenseUncheckedCreateNestedManyWithoutSourceInput
    forms?: WordFormUncheckedCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryUncheckedCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUpdateManyWithoutSourceNestedInput
    forms?: WordFormUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUncheckedUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUncheckedUpdateManyWithoutSourceNestedInput
    forms?: WordFormUncheckedUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceCreateManyInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
  }

  export type DataSourceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DataSourceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WordCreateInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    source: DataSourceCreateNestedOneWithoutWordsInput
    senses?: WordSenseCreateNestedManyWithoutWordInput
    form?: WordFormCreateNestedOneWithoutWordInput
    examTags?: WordExamTagCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutWordInput
    records?: LearningRecordCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseUncheckedCreateNestedManyWithoutWordInput
    form?: WordFormUncheckedCreateNestedOneWithoutWordInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutWordInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutWordsNestedInput
    senses?: WordSenseUpdateManyWithoutWordNestedInput
    form?: WordFormUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutWordNestedInput
    records?: LearningRecordUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUncheckedUpdateManyWithoutWordNestedInput
    form?: WordFormUncheckedUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutWordNestedInput
  }

  export type WordCreateManyInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSenseCreateInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSensesInput
    source: DataSourceCreateNestedOneWithoutSensesInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutSenseInput
    records?: LearningRecordCreateNestedManyWithoutSenseInput
  }

  export type WordSenseUncheckedCreateInput = {
    id?: string
    wordId: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    sourceId: string
    createdAt?: Date | string
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutSenseInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutSenseInput
  }

  export type WordSenseUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSensesNestedInput
    source?: DataSourceUpdateOneRequiredWithoutSensesNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutSenseNestedInput
    records?: LearningRecordUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutSenseNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseCreateManyInput = {
    id?: string
    wordId: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordSenseUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSenseUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordFormCreateInput = {
    id?: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutFormInput
    source: DataSourceCreateNestedOneWithoutFormsInput
  }

  export type WordFormUncheckedCreateInput = {
    id?: string
    wordId: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordFormUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutFormNestedInput
    source?: DataSourceUpdateOneRequiredWithoutFormsNestedInput
  }

  export type WordFormUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordFormCreateManyInput = {
    id?: string
    wordId: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordFormUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordFormUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamCategoryCreateInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    level: number
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: string | null
    tags?: WordExamTagCreateNestedManyWithoutExamInput
  }

  export type ExamCategoryUncheckedCreateInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    level: number
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: string | null
    tags?: WordExamTagUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCategoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hasVerifiedList?: BoolFieldUpdateOperationsInput | boolean
    hasRealFrequency?: BoolFieldUpdateOperationsInput | boolean
    note?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WordExamTagUpdateManyWithoutExamNestedInput
  }

  export type ExamCategoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hasVerifiedList?: BoolFieldUpdateOperationsInput | boolean
    hasRealFrequency?: BoolFieldUpdateOperationsInput | boolean
    note?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WordExamTagUncheckedUpdateManyWithoutExamNestedInput
  }

  export type ExamCategoryCreateManyInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    level: number
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: string | null
  }

  export type ExamCategoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hasVerifiedList?: BoolFieldUpdateOperationsInput | boolean
    hasRealFrequency?: BoolFieldUpdateOperationsInput | boolean
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExamCategoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hasVerifiedList?: BoolFieldUpdateOperationsInput | boolean
    hasRealFrequency?: BoolFieldUpdateOperationsInput | boolean
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WordExamTagCreateInput = {
    id?: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutExamTagsInput
    exam: ExamCategoryCreateNestedOneWithoutTagsInput
    source: DataSourceCreateNestedOneWithoutExamTagsInput
  }

  export type WordExamTagUncheckedCreateInput = {
    id?: string
    wordId: string
    examId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordExamTagUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutExamTagsNestedInput
    exam?: ExamCategoryUpdateOneRequiredWithoutTagsNestedInput
    source?: DataSourceUpdateOneRequiredWithoutExamTagsNestedInput
  }

  export type WordExamTagUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagCreateManyInput = {
    id?: string
    wordId: string
    examId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordExamTagUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneCategoryCreateInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    createdAt?: Date | string
    source?: DataSourceCreateNestedOneWithoutSceneNotesInput
    words?: WordSceneRelationCreateNestedManyWithoutSceneInput
    logs?: RecommendationLogCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryUncheckedCreateInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    sourceId?: string | null
    createdAt?: Date | string
    words?: WordSceneRelationUncheckedCreateNestedManyWithoutSceneInput
    logs?: RecommendationLogUncheckedCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneWithoutSceneNotesNestedInput
    words?: WordSceneRelationUpdateManyWithoutSceneNestedInput
    logs?: RecommendationLogUpdateManyWithoutSceneNestedInput
  }

  export type SceneCategoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    words?: WordSceneRelationUncheckedUpdateManyWithoutSceneNestedInput
    logs?: RecommendationLogUncheckedUpdateManyWithoutSceneNestedInput
  }

  export type SceneCategoryCreateManyInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    sourceId?: string | null
    createdAt?: Date | string
  }

  export type SceneCategoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneCategoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationCreateInput = {
    id?: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSceneLinksInput
    sense?: WordSenseCreateNestedOneWithoutSceneLinksInput
    scene: SceneCategoryCreateNestedOneWithoutWordsInput
  }

  export type WordSceneRelationUncheckedCreateInput = {
    id?: string
    wordId: string
    senseId?: string | null
    sceneId: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type WordSceneRelationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSceneLinksNestedInput
    sense?: WordSenseUpdateOneWithoutSceneLinksNestedInput
    scene?: SceneCategoryUpdateOneRequiredWithoutWordsNestedInput
  }

  export type WordSceneRelationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    sceneId?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationCreateManyInput = {
    id?: string
    wordId: string
    senseId?: string | null
    sceneId: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type WordSceneRelationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    sceneId?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordCreateInput = {
    id?: string
    userKey: string
    senseKey?: string
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    word: WordCreateNestedOneWithoutRecordsInput
    sense?: WordSenseCreateNestedOneWithoutRecordsInput
  }

  export type LearningRecordUncheckedCreateInput = {
    id?: string
    userKey: string
    wordId: string
    senseKey?: string
    senseId?: string | null
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LearningRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutRecordsNestedInput
    sense?: WordSenseUpdateOneWithoutRecordsNestedInput
  }

  export type LearningRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordCreateManyInput = {
    id?: string
    userKey: string
    wordId: string
    senseKey?: string
    senseId?: string | null
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LearningRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecommendationLogCreateInput = {
    id?: string
    userKey: string
    examSlugs: string
    wordIds: string
    createdAt?: Date | string
    scene: SceneCategoryCreateNestedOneWithoutLogsInput
  }

  export type RecommendationLogUncheckedCreateInput = {
    id?: string
    userKey: string
    sceneId: string
    examSlugs: string
    wordIds: string
    createdAt?: Date | string
  }

  export type RecommendationLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scene?: SceneCategoryUpdateOneRequiredWithoutLogsNestedInput
  }

  export type RecommendationLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    sceneId?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecommendationLogCreateManyInput = {
    id?: string
    userKey: string
    sceneId: string
    examSlugs: string
    wordIds: string
    createdAt?: Date | string
  }

  export type RecommendationLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecommendationLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    sceneId?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneImportReportCreateInput = {
    id?: string
    sceneSlug: string
    curatedCount: number
    insertedCount: number
    missingCount: number
    coverage: string
    gaps: string
    importedAt?: Date | string
  }

  export type SceneImportReportUncheckedCreateInput = {
    id?: string
    sceneSlug: string
    curatedCount: number
    insertedCount: number
    missingCount: number
    coverage: string
    gaps: string
    importedAt?: Date | string
  }

  export type SceneImportReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sceneSlug?: StringFieldUpdateOperationsInput | string
    curatedCount?: IntFieldUpdateOperationsInput | number
    insertedCount?: IntFieldUpdateOperationsInput | number
    missingCount?: IntFieldUpdateOperationsInput | number
    coverage?: StringFieldUpdateOperationsInput | string
    gaps?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneImportReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sceneSlug?: StringFieldUpdateOperationsInput | string
    curatedCount?: IntFieldUpdateOperationsInput | number
    insertedCount?: IntFieldUpdateOperationsInput | number
    missingCount?: IntFieldUpdateOperationsInput | number
    coverage?: StringFieldUpdateOperationsInput | string
    gaps?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneImportReportCreateManyInput = {
    id?: string
    sceneSlug: string
    curatedCount: number
    insertedCount: number
    missingCount: number
    coverage: string
    gaps: string
    importedAt?: Date | string
  }

  export type SceneImportReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sceneSlug?: StringFieldUpdateOperationsInput | string
    curatedCount?: IntFieldUpdateOperationsInput | number
    insertedCount?: IntFieldUpdateOperationsInput | number
    missingCount?: IntFieldUpdateOperationsInput | number
    coverage?: StringFieldUpdateOperationsInput | string
    gaps?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneImportReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sceneSlug?: StringFieldUpdateOperationsInput | string
    curatedCount?: IntFieldUpdateOperationsInput | number
    insertedCount?: IntFieldUpdateOperationsInput | number
    missingCount?: IntFieldUpdateOperationsInput | number
    coverage?: StringFieldUpdateOperationsInput | string
    gaps?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type WordListRelationFilter = {
    every?: WordWhereInput
    some?: WordWhereInput
    none?: WordWhereInput
  }

  export type WordSenseListRelationFilter = {
    every?: WordSenseWhereInput
    some?: WordSenseWhereInput
    none?: WordSenseWhereInput
  }

  export type WordFormListRelationFilter = {
    every?: WordFormWhereInput
    some?: WordFormWhereInput
    none?: WordFormWhereInput
  }

  export type WordExamTagListRelationFilter = {
    every?: WordExamTagWhereInput
    some?: WordExamTagWhereInput
    none?: WordExamTagWhereInput
  }

  export type SceneCategoryListRelationFilter = {
    every?: SceneCategoryWhereInput
    some?: SceneCategoryWhereInput
    none?: SceneCategoryWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WordSenseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WordFormOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WordExamTagOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SceneCategoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DataSourceCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    repoUrl?: SortOrder
    version?: SortOrder
    license?: SortOrder
    licenseUrl?: SortOrder
    originalAuthor?: SortOrder
    dataOrigin?: SortOrder
    commercialStatus?: SortOrder
    attribution?: SortOrder
    fieldsUsed?: SortOrder
    importedAt?: SortOrder
    notes?: SortOrder
  }

  export type DataSourceMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    repoUrl?: SortOrder
    version?: SortOrder
    license?: SortOrder
    licenseUrl?: SortOrder
    originalAuthor?: SortOrder
    dataOrigin?: SortOrder
    commercialStatus?: SortOrder
    attribution?: SortOrder
    fieldsUsed?: SortOrder
    importedAt?: SortOrder
    notes?: SortOrder
  }

  export type DataSourceMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    repoUrl?: SortOrder
    version?: SortOrder
    license?: SortOrder
    licenseUrl?: SortOrder
    originalAuthor?: SortOrder
    dataOrigin?: SortOrder
    commercialStatus?: SortOrder
    attribution?: SortOrder
    fieldsUsed?: SortOrder
    importedAt?: SortOrder
    notes?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DataSourceRelationFilter = {
    is?: DataSourceWhereInput
    isNot?: DataSourceWhereInput
  }

  export type WordFormNullableRelationFilter = {
    is?: WordFormWhereInput | null
    isNot?: WordFormWhereInput | null
  }

  export type WordSceneRelationListRelationFilter = {
    every?: WordSceneRelationWhereInput
    some?: WordSceneRelationWhereInput
    none?: WordSceneRelationWhereInput
  }

  export type LearningRecordListRelationFilter = {
    every?: LearningRecordWhereInput
    some?: LearningRecordWhereInput
    none?: LearningRecordWhereInput
  }

  export type WordSceneRelationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LearningRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WordCountOrderByAggregateInput = {
    id?: SortOrder
    word?: SortOrder
    lemma?: SortOrder
    phoneticUk?: SortOrder
    phoneticUs?: SortOrder
    frequency?: SortOrder
    frequencySource?: SortOrder
    difficulty?: SortOrder
    posList?: SortOrder
    transRaw?: SortOrder
    defRaw?: SortOrder
    sourceId?: SortOrder
    reviewStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WordAvgOrderByAggregateInput = {
    frequency?: SortOrder
    difficulty?: SortOrder
  }

  export type WordMaxOrderByAggregateInput = {
    id?: SortOrder
    word?: SortOrder
    lemma?: SortOrder
    phoneticUk?: SortOrder
    phoneticUs?: SortOrder
    frequency?: SortOrder
    frequencySource?: SortOrder
    difficulty?: SortOrder
    posList?: SortOrder
    transRaw?: SortOrder
    defRaw?: SortOrder
    sourceId?: SortOrder
    reviewStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WordMinOrderByAggregateInput = {
    id?: SortOrder
    word?: SortOrder
    lemma?: SortOrder
    phoneticUk?: SortOrder
    phoneticUs?: SortOrder
    frequency?: SortOrder
    frequencySource?: SortOrder
    difficulty?: SortOrder
    posList?: SortOrder
    transRaw?: SortOrder
    defRaw?: SortOrder
    sourceId?: SortOrder
    reviewStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WordSumOrderByAggregateInput = {
    frequency?: SortOrder
    difficulty?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type WordRelationFilter = {
    is?: WordWhereInput
    isNot?: WordWhereInput
  }

  export type WordSenseWordIdSynsetIdCompoundUniqueInput = {
    wordId: string
    synsetId: string
  }

  export type WordSenseCountOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    pos?: SortOrder
    definitionEn?: SortOrder
    glossZh?: SortOrder
    senseType?: SortOrder
    senseRank?: SortOrder
    relations?: SortOrder
    synsetId?: SortOrder
    lexFile?: SortOrder
    examples?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordSenseAvgOrderByAggregateInput = {
    senseRank?: SortOrder
  }

  export type WordSenseMaxOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    pos?: SortOrder
    definitionEn?: SortOrder
    glossZh?: SortOrder
    senseType?: SortOrder
    senseRank?: SortOrder
    relations?: SortOrder
    synsetId?: SortOrder
    lexFile?: SortOrder
    examples?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordSenseMinOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    pos?: SortOrder
    definitionEn?: SortOrder
    glossZh?: SortOrder
    senseType?: SortOrder
    senseRank?: SortOrder
    relations?: SortOrder
    synsetId?: SortOrder
    lexFile?: SortOrder
    examples?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordSenseSumOrderByAggregateInput = {
    senseRank?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type WordFormCountOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    past?: SortOrder
    pastParticiple?: SortOrder
    presentParticiple?: SortOrder
    thirdPerson?: SortOrder
    plural?: SortOrder
    comparative?: SortOrder
    superlative?: SortOrder
    other?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordFormMaxOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    past?: SortOrder
    pastParticiple?: SortOrder
    presentParticiple?: SortOrder
    thirdPerson?: SortOrder
    plural?: SortOrder
    comparative?: SortOrder
    superlative?: SortOrder
    other?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordFormMinOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    past?: SortOrder
    pastParticiple?: SortOrder
    presentParticiple?: SortOrder
    thirdPerson?: SortOrder
    plural?: SortOrder
    comparative?: SortOrder
    superlative?: SortOrder
    other?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ExamCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    level?: SortOrder
    hasVerifiedList?: SortOrder
    hasRealFrequency?: SortOrder
    note?: SortOrder
  }

  export type ExamCategoryAvgOrderByAggregateInput = {
    level?: SortOrder
  }

  export type ExamCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    level?: SortOrder
    hasVerifiedList?: SortOrder
    hasRealFrequency?: SortOrder
    note?: SortOrder
  }

  export type ExamCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    level?: SortOrder
    hasVerifiedList?: SortOrder
    hasRealFrequency?: SortOrder
    note?: SortOrder
  }

  export type ExamCategorySumOrderByAggregateInput = {
    level?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ExamCategoryRelationFilter = {
    is?: ExamCategoryWhereInput
    isNot?: ExamCategoryWhereInput
  }

  export type WordExamTagWordIdExamIdTagSourceCompoundUniqueInput = {
    wordId: string
    examId: string
    tagSource: string
  }

  export type WordExamTagCountOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    examId?: SortOrder
    tagSource?: SortOrder
    verified?: SortOrder
    examFrequency?: SortOrder
    frequencyScope?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordExamTagAvgOrderByAggregateInput = {
    examFrequency?: SortOrder
  }

  export type WordExamTagMaxOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    examId?: SortOrder
    tagSource?: SortOrder
    verified?: SortOrder
    examFrequency?: SortOrder
    frequencyScope?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordExamTagMinOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    examId?: SortOrder
    tagSource?: SortOrder
    verified?: SortOrder
    examFrequency?: SortOrder
    frequencyScope?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type WordExamTagSumOrderByAggregateInput = {
    examFrequency?: SortOrder
  }

  export type DataSourceNullableRelationFilter = {
    is?: DataSourceWhereInput | null
    isNot?: DataSourceWhereInput | null
  }

  export type RecommendationLogListRelationFilter = {
    every?: RecommendationLogWhereInput
    some?: RecommendationLogWhereInput
    none?: RecommendationLogWhereInput
  }

  export type RecommendationLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SceneCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    groupSlug?: SortOrder
    groupNameZh?: SortOrder
    keywords?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type SceneCategoryAvgOrderByAggregateInput = {
    sortOrder?: SortOrder
  }

  export type SceneCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    groupSlug?: SortOrder
    groupNameZh?: SortOrder
    keywords?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type SceneCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    nameZh?: SortOrder
    nameEn?: SortOrder
    groupSlug?: SortOrder
    groupNameZh?: SortOrder
    keywords?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    sourceId?: SortOrder
    createdAt?: SortOrder
  }

  export type SceneCategorySumOrderByAggregateInput = {
    sortOrder?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type WordSenseNullableRelationFilter = {
    is?: WordSenseWhereInput | null
    isNot?: WordSenseWhereInput | null
  }

  export type SceneCategoryRelationFilter = {
    is?: SceneCategoryWhereInput
    isNot?: SceneCategoryWhereInput
  }

  export type WordSceneRelationWordIdSceneIdCompoundUniqueInput = {
    wordId: string
    sceneId: string
  }

  export type WordSceneRelationCountOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    senseId?: SortOrder
    sceneId?: SortOrder
    relevance?: SortOrder
    visualScore?: SortOrder
    drawable?: SortOrder
    weight?: SortOrder
    curatedNote?: SortOrder
    curatedGlossZh?: SortOrder
    glossSource?: SortOrder
    glossReviewStatus?: SortOrder
    createdAt?: SortOrder
  }

  export type WordSceneRelationAvgOrderByAggregateInput = {
    relevance?: SortOrder
    visualScore?: SortOrder
    weight?: SortOrder
  }

  export type WordSceneRelationMaxOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    senseId?: SortOrder
    sceneId?: SortOrder
    relevance?: SortOrder
    visualScore?: SortOrder
    drawable?: SortOrder
    weight?: SortOrder
    curatedNote?: SortOrder
    curatedGlossZh?: SortOrder
    glossSource?: SortOrder
    glossReviewStatus?: SortOrder
    createdAt?: SortOrder
  }

  export type WordSceneRelationMinOrderByAggregateInput = {
    id?: SortOrder
    wordId?: SortOrder
    senseId?: SortOrder
    sceneId?: SortOrder
    relevance?: SortOrder
    visualScore?: SortOrder
    drawable?: SortOrder
    weight?: SortOrder
    curatedNote?: SortOrder
    curatedGlossZh?: SortOrder
    glossSource?: SortOrder
    glossReviewStatus?: SortOrder
    createdAt?: SortOrder
  }

  export type WordSceneRelationSumOrderByAggregateInput = {
    relevance?: SortOrder
    visualScore?: SortOrder
    weight?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type LearningRecordUserKeyWordIdSenseKeyCompoundUniqueInput = {
    userKey: string
    wordId: string
    senseKey: string
  }

  export type LearningRecordCountOrderByAggregateInput = {
    id?: SortOrder
    userKey?: SortOrder
    wordId?: SortOrder
    senseKey?: SortOrder
    senseId?: SortOrder
    stage?: SortOrder
    status?: SortOrder
    reviews?: SortOrder
    lastRatedAt?: SortOrder
    dueAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LearningRecordAvgOrderByAggregateInput = {
    stage?: SortOrder
    reviews?: SortOrder
  }

  export type LearningRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    userKey?: SortOrder
    wordId?: SortOrder
    senseKey?: SortOrder
    senseId?: SortOrder
    stage?: SortOrder
    status?: SortOrder
    reviews?: SortOrder
    lastRatedAt?: SortOrder
    dueAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LearningRecordMinOrderByAggregateInput = {
    id?: SortOrder
    userKey?: SortOrder
    wordId?: SortOrder
    senseKey?: SortOrder
    senseId?: SortOrder
    stage?: SortOrder
    status?: SortOrder
    reviews?: SortOrder
    lastRatedAt?: SortOrder
    dueAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LearningRecordSumOrderByAggregateInput = {
    stage?: SortOrder
    reviews?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type RecommendationLogCountOrderByAggregateInput = {
    id?: SortOrder
    userKey?: SortOrder
    sceneId?: SortOrder
    examSlugs?: SortOrder
    wordIds?: SortOrder
    createdAt?: SortOrder
  }

  export type RecommendationLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userKey?: SortOrder
    sceneId?: SortOrder
    examSlugs?: SortOrder
    wordIds?: SortOrder
    createdAt?: SortOrder
  }

  export type RecommendationLogMinOrderByAggregateInput = {
    id?: SortOrder
    userKey?: SortOrder
    sceneId?: SortOrder
    examSlugs?: SortOrder
    wordIds?: SortOrder
    createdAt?: SortOrder
  }

  export type SceneImportReportCountOrderByAggregateInput = {
    id?: SortOrder
    sceneSlug?: SortOrder
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
    coverage?: SortOrder
    gaps?: SortOrder
    importedAt?: SortOrder
  }

  export type SceneImportReportAvgOrderByAggregateInput = {
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
  }

  export type SceneImportReportMaxOrderByAggregateInput = {
    id?: SortOrder
    sceneSlug?: SortOrder
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
    coverage?: SortOrder
    gaps?: SortOrder
    importedAt?: SortOrder
  }

  export type SceneImportReportMinOrderByAggregateInput = {
    id?: SortOrder
    sceneSlug?: SortOrder
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
    coverage?: SortOrder
    gaps?: SortOrder
    importedAt?: SortOrder
  }

  export type SceneImportReportSumOrderByAggregateInput = {
    curatedCount?: SortOrder
    insertedCount?: SortOrder
    missingCount?: SortOrder
  }

  export type WordCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordCreateWithoutSourceInput, WordUncheckedCreateWithoutSourceInput> | WordCreateWithoutSourceInput[] | WordUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordCreateOrConnectWithoutSourceInput | WordCreateOrConnectWithoutSourceInput[]
    createMany?: WordCreateManySourceInputEnvelope
    connect?: WordWhereUniqueInput | WordWhereUniqueInput[]
  }

  export type WordSenseCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordSenseCreateWithoutSourceInput, WordSenseUncheckedCreateWithoutSourceInput> | WordSenseCreateWithoutSourceInput[] | WordSenseUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutSourceInput | WordSenseCreateOrConnectWithoutSourceInput[]
    createMany?: WordSenseCreateManySourceInputEnvelope
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
  }

  export type WordFormCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordFormCreateWithoutSourceInput, WordFormUncheckedCreateWithoutSourceInput> | WordFormCreateWithoutSourceInput[] | WordFormUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordFormCreateOrConnectWithoutSourceInput | WordFormCreateOrConnectWithoutSourceInput[]
    createMany?: WordFormCreateManySourceInputEnvelope
    connect?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
  }

  export type WordExamTagCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordExamTagCreateWithoutSourceInput, WordExamTagUncheckedCreateWithoutSourceInput> | WordExamTagCreateWithoutSourceInput[] | WordExamTagUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutSourceInput | WordExamTagCreateOrConnectWithoutSourceInput[]
    createMany?: WordExamTagCreateManySourceInputEnvelope
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
  }

  export type SceneCategoryCreateNestedManyWithoutSourceInput = {
    create?: XOR<SceneCategoryCreateWithoutSourceInput, SceneCategoryUncheckedCreateWithoutSourceInput> | SceneCategoryCreateWithoutSourceInput[] | SceneCategoryUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutSourceInput | SceneCategoryCreateOrConnectWithoutSourceInput[]
    createMany?: SceneCategoryCreateManySourceInputEnvelope
    connect?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
  }

  export type WordUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordCreateWithoutSourceInput, WordUncheckedCreateWithoutSourceInput> | WordCreateWithoutSourceInput[] | WordUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordCreateOrConnectWithoutSourceInput | WordCreateOrConnectWithoutSourceInput[]
    createMany?: WordCreateManySourceInputEnvelope
    connect?: WordWhereUniqueInput | WordWhereUniqueInput[]
  }

  export type WordSenseUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordSenseCreateWithoutSourceInput, WordSenseUncheckedCreateWithoutSourceInput> | WordSenseCreateWithoutSourceInput[] | WordSenseUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutSourceInput | WordSenseCreateOrConnectWithoutSourceInput[]
    createMany?: WordSenseCreateManySourceInputEnvelope
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
  }

  export type WordFormUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordFormCreateWithoutSourceInput, WordFormUncheckedCreateWithoutSourceInput> | WordFormCreateWithoutSourceInput[] | WordFormUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordFormCreateOrConnectWithoutSourceInput | WordFormCreateOrConnectWithoutSourceInput[]
    createMany?: WordFormCreateManySourceInputEnvelope
    connect?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
  }

  export type WordExamTagUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<WordExamTagCreateWithoutSourceInput, WordExamTagUncheckedCreateWithoutSourceInput> | WordExamTagCreateWithoutSourceInput[] | WordExamTagUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutSourceInput | WordExamTagCreateOrConnectWithoutSourceInput[]
    createMany?: WordExamTagCreateManySourceInputEnvelope
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
  }

  export type SceneCategoryUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<SceneCategoryCreateWithoutSourceInput, SceneCategoryUncheckedCreateWithoutSourceInput> | SceneCategoryCreateWithoutSourceInput[] | SceneCategoryUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutSourceInput | SceneCategoryCreateOrConnectWithoutSourceInput[]
    createMany?: SceneCategoryCreateManySourceInputEnvelope
    connect?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type WordUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordCreateWithoutSourceInput, WordUncheckedCreateWithoutSourceInput> | WordCreateWithoutSourceInput[] | WordUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordCreateOrConnectWithoutSourceInput | WordCreateOrConnectWithoutSourceInput[]
    upsert?: WordUpsertWithWhereUniqueWithoutSourceInput | WordUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordCreateManySourceInputEnvelope
    set?: WordWhereUniqueInput | WordWhereUniqueInput[]
    disconnect?: WordWhereUniqueInput | WordWhereUniqueInput[]
    delete?: WordWhereUniqueInput | WordWhereUniqueInput[]
    connect?: WordWhereUniqueInput | WordWhereUniqueInput[]
    update?: WordUpdateWithWhereUniqueWithoutSourceInput | WordUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordUpdateManyWithWhereWithoutSourceInput | WordUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordScalarWhereInput | WordScalarWhereInput[]
  }

  export type WordSenseUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordSenseCreateWithoutSourceInput, WordSenseUncheckedCreateWithoutSourceInput> | WordSenseCreateWithoutSourceInput[] | WordSenseUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutSourceInput | WordSenseCreateOrConnectWithoutSourceInput[]
    upsert?: WordSenseUpsertWithWhereUniqueWithoutSourceInput | WordSenseUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordSenseCreateManySourceInputEnvelope
    set?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    disconnect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    delete?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    update?: WordSenseUpdateWithWhereUniqueWithoutSourceInput | WordSenseUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordSenseUpdateManyWithWhereWithoutSourceInput | WordSenseUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordSenseScalarWhereInput | WordSenseScalarWhereInput[]
  }

  export type WordFormUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordFormCreateWithoutSourceInput, WordFormUncheckedCreateWithoutSourceInput> | WordFormCreateWithoutSourceInput[] | WordFormUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordFormCreateOrConnectWithoutSourceInput | WordFormCreateOrConnectWithoutSourceInput[]
    upsert?: WordFormUpsertWithWhereUniqueWithoutSourceInput | WordFormUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordFormCreateManySourceInputEnvelope
    set?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    disconnect?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    delete?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    connect?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    update?: WordFormUpdateWithWhereUniqueWithoutSourceInput | WordFormUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordFormUpdateManyWithWhereWithoutSourceInput | WordFormUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordFormScalarWhereInput | WordFormScalarWhereInput[]
  }

  export type WordExamTagUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordExamTagCreateWithoutSourceInput, WordExamTagUncheckedCreateWithoutSourceInput> | WordExamTagCreateWithoutSourceInput[] | WordExamTagUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutSourceInput | WordExamTagCreateOrConnectWithoutSourceInput[]
    upsert?: WordExamTagUpsertWithWhereUniqueWithoutSourceInput | WordExamTagUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordExamTagCreateManySourceInputEnvelope
    set?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    disconnect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    delete?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    update?: WordExamTagUpdateWithWhereUniqueWithoutSourceInput | WordExamTagUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordExamTagUpdateManyWithWhereWithoutSourceInput | WordExamTagUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
  }

  export type SceneCategoryUpdateManyWithoutSourceNestedInput = {
    create?: XOR<SceneCategoryCreateWithoutSourceInput, SceneCategoryUncheckedCreateWithoutSourceInput> | SceneCategoryCreateWithoutSourceInput[] | SceneCategoryUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutSourceInput | SceneCategoryCreateOrConnectWithoutSourceInput[]
    upsert?: SceneCategoryUpsertWithWhereUniqueWithoutSourceInput | SceneCategoryUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: SceneCategoryCreateManySourceInputEnvelope
    set?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    disconnect?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    delete?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    connect?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    update?: SceneCategoryUpdateWithWhereUniqueWithoutSourceInput | SceneCategoryUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: SceneCategoryUpdateManyWithWhereWithoutSourceInput | SceneCategoryUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: SceneCategoryScalarWhereInput | SceneCategoryScalarWhereInput[]
  }

  export type WordUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordCreateWithoutSourceInput, WordUncheckedCreateWithoutSourceInput> | WordCreateWithoutSourceInput[] | WordUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordCreateOrConnectWithoutSourceInput | WordCreateOrConnectWithoutSourceInput[]
    upsert?: WordUpsertWithWhereUniqueWithoutSourceInput | WordUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordCreateManySourceInputEnvelope
    set?: WordWhereUniqueInput | WordWhereUniqueInput[]
    disconnect?: WordWhereUniqueInput | WordWhereUniqueInput[]
    delete?: WordWhereUniqueInput | WordWhereUniqueInput[]
    connect?: WordWhereUniqueInput | WordWhereUniqueInput[]
    update?: WordUpdateWithWhereUniqueWithoutSourceInput | WordUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordUpdateManyWithWhereWithoutSourceInput | WordUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordScalarWhereInput | WordScalarWhereInput[]
  }

  export type WordSenseUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordSenseCreateWithoutSourceInput, WordSenseUncheckedCreateWithoutSourceInput> | WordSenseCreateWithoutSourceInput[] | WordSenseUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutSourceInput | WordSenseCreateOrConnectWithoutSourceInput[]
    upsert?: WordSenseUpsertWithWhereUniqueWithoutSourceInput | WordSenseUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordSenseCreateManySourceInputEnvelope
    set?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    disconnect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    delete?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    update?: WordSenseUpdateWithWhereUniqueWithoutSourceInput | WordSenseUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordSenseUpdateManyWithWhereWithoutSourceInput | WordSenseUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordSenseScalarWhereInput | WordSenseScalarWhereInput[]
  }

  export type WordFormUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordFormCreateWithoutSourceInput, WordFormUncheckedCreateWithoutSourceInput> | WordFormCreateWithoutSourceInput[] | WordFormUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordFormCreateOrConnectWithoutSourceInput | WordFormCreateOrConnectWithoutSourceInput[]
    upsert?: WordFormUpsertWithWhereUniqueWithoutSourceInput | WordFormUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordFormCreateManySourceInputEnvelope
    set?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    disconnect?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    delete?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    connect?: WordFormWhereUniqueInput | WordFormWhereUniqueInput[]
    update?: WordFormUpdateWithWhereUniqueWithoutSourceInput | WordFormUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordFormUpdateManyWithWhereWithoutSourceInput | WordFormUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordFormScalarWhereInput | WordFormScalarWhereInput[]
  }

  export type WordExamTagUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WordExamTagCreateWithoutSourceInput, WordExamTagUncheckedCreateWithoutSourceInput> | WordExamTagCreateWithoutSourceInput[] | WordExamTagUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutSourceInput | WordExamTagCreateOrConnectWithoutSourceInput[]
    upsert?: WordExamTagUpsertWithWhereUniqueWithoutSourceInput | WordExamTagUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WordExamTagCreateManySourceInputEnvelope
    set?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    disconnect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    delete?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    update?: WordExamTagUpdateWithWhereUniqueWithoutSourceInput | WordExamTagUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WordExamTagUpdateManyWithWhereWithoutSourceInput | WordExamTagUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
  }

  export type SceneCategoryUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<SceneCategoryCreateWithoutSourceInput, SceneCategoryUncheckedCreateWithoutSourceInput> | SceneCategoryCreateWithoutSourceInput[] | SceneCategoryUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutSourceInput | SceneCategoryCreateOrConnectWithoutSourceInput[]
    upsert?: SceneCategoryUpsertWithWhereUniqueWithoutSourceInput | SceneCategoryUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: SceneCategoryCreateManySourceInputEnvelope
    set?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    disconnect?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    delete?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    connect?: SceneCategoryWhereUniqueInput | SceneCategoryWhereUniqueInput[]
    update?: SceneCategoryUpdateWithWhereUniqueWithoutSourceInput | SceneCategoryUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: SceneCategoryUpdateManyWithWhereWithoutSourceInput | SceneCategoryUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: SceneCategoryScalarWhereInput | SceneCategoryScalarWhereInput[]
  }

  export type DataSourceCreateNestedOneWithoutWordsInput = {
    create?: XOR<DataSourceCreateWithoutWordsInput, DataSourceUncheckedCreateWithoutWordsInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutWordsInput
    connect?: DataSourceWhereUniqueInput
  }

  export type WordSenseCreateNestedManyWithoutWordInput = {
    create?: XOR<WordSenseCreateWithoutWordInput, WordSenseUncheckedCreateWithoutWordInput> | WordSenseCreateWithoutWordInput[] | WordSenseUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutWordInput | WordSenseCreateOrConnectWithoutWordInput[]
    createMany?: WordSenseCreateManyWordInputEnvelope
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
  }

  export type WordFormCreateNestedOneWithoutWordInput = {
    create?: XOR<WordFormCreateWithoutWordInput, WordFormUncheckedCreateWithoutWordInput>
    connectOrCreate?: WordFormCreateOrConnectWithoutWordInput
    connect?: WordFormWhereUniqueInput
  }

  export type WordExamTagCreateNestedManyWithoutWordInput = {
    create?: XOR<WordExamTagCreateWithoutWordInput, WordExamTagUncheckedCreateWithoutWordInput> | WordExamTagCreateWithoutWordInput[] | WordExamTagUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutWordInput | WordExamTagCreateOrConnectWithoutWordInput[]
    createMany?: WordExamTagCreateManyWordInputEnvelope
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
  }

  export type WordSceneRelationCreateNestedManyWithoutWordInput = {
    create?: XOR<WordSceneRelationCreateWithoutWordInput, WordSceneRelationUncheckedCreateWithoutWordInput> | WordSceneRelationCreateWithoutWordInput[] | WordSceneRelationUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutWordInput | WordSceneRelationCreateOrConnectWithoutWordInput[]
    createMany?: WordSceneRelationCreateManyWordInputEnvelope
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
  }

  export type LearningRecordCreateNestedManyWithoutWordInput = {
    create?: XOR<LearningRecordCreateWithoutWordInput, LearningRecordUncheckedCreateWithoutWordInput> | LearningRecordCreateWithoutWordInput[] | LearningRecordUncheckedCreateWithoutWordInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutWordInput | LearningRecordCreateOrConnectWithoutWordInput[]
    createMany?: LearningRecordCreateManyWordInputEnvelope
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
  }

  export type WordSenseUncheckedCreateNestedManyWithoutWordInput = {
    create?: XOR<WordSenseCreateWithoutWordInput, WordSenseUncheckedCreateWithoutWordInput> | WordSenseCreateWithoutWordInput[] | WordSenseUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutWordInput | WordSenseCreateOrConnectWithoutWordInput[]
    createMany?: WordSenseCreateManyWordInputEnvelope
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
  }

  export type WordFormUncheckedCreateNestedOneWithoutWordInput = {
    create?: XOR<WordFormCreateWithoutWordInput, WordFormUncheckedCreateWithoutWordInput>
    connectOrCreate?: WordFormCreateOrConnectWithoutWordInput
    connect?: WordFormWhereUniqueInput
  }

  export type WordExamTagUncheckedCreateNestedManyWithoutWordInput = {
    create?: XOR<WordExamTagCreateWithoutWordInput, WordExamTagUncheckedCreateWithoutWordInput> | WordExamTagCreateWithoutWordInput[] | WordExamTagUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutWordInput | WordExamTagCreateOrConnectWithoutWordInput[]
    createMany?: WordExamTagCreateManyWordInputEnvelope
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
  }

  export type WordSceneRelationUncheckedCreateNestedManyWithoutWordInput = {
    create?: XOR<WordSceneRelationCreateWithoutWordInput, WordSceneRelationUncheckedCreateWithoutWordInput> | WordSceneRelationCreateWithoutWordInput[] | WordSceneRelationUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutWordInput | WordSceneRelationCreateOrConnectWithoutWordInput[]
    createMany?: WordSceneRelationCreateManyWordInputEnvelope
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
  }

  export type LearningRecordUncheckedCreateNestedManyWithoutWordInput = {
    create?: XOR<LearningRecordCreateWithoutWordInput, LearningRecordUncheckedCreateWithoutWordInput> | LearningRecordCreateWithoutWordInput[] | LearningRecordUncheckedCreateWithoutWordInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutWordInput | LearningRecordCreateOrConnectWithoutWordInput[]
    createMany?: LearningRecordCreateManyWordInputEnvelope
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DataSourceUpdateOneRequiredWithoutWordsNestedInput = {
    create?: XOR<DataSourceCreateWithoutWordsInput, DataSourceUncheckedCreateWithoutWordsInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutWordsInput
    upsert?: DataSourceUpsertWithoutWordsInput
    connect?: DataSourceWhereUniqueInput
    update?: XOR<XOR<DataSourceUpdateToOneWithWhereWithoutWordsInput, DataSourceUpdateWithoutWordsInput>, DataSourceUncheckedUpdateWithoutWordsInput>
  }

  export type WordSenseUpdateManyWithoutWordNestedInput = {
    create?: XOR<WordSenseCreateWithoutWordInput, WordSenseUncheckedCreateWithoutWordInput> | WordSenseCreateWithoutWordInput[] | WordSenseUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutWordInput | WordSenseCreateOrConnectWithoutWordInput[]
    upsert?: WordSenseUpsertWithWhereUniqueWithoutWordInput | WordSenseUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: WordSenseCreateManyWordInputEnvelope
    set?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    disconnect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    delete?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    update?: WordSenseUpdateWithWhereUniqueWithoutWordInput | WordSenseUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: WordSenseUpdateManyWithWhereWithoutWordInput | WordSenseUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: WordSenseScalarWhereInput | WordSenseScalarWhereInput[]
  }

  export type WordFormUpdateOneWithoutWordNestedInput = {
    create?: XOR<WordFormCreateWithoutWordInput, WordFormUncheckedCreateWithoutWordInput>
    connectOrCreate?: WordFormCreateOrConnectWithoutWordInput
    upsert?: WordFormUpsertWithoutWordInput
    disconnect?: WordFormWhereInput | boolean
    delete?: WordFormWhereInput | boolean
    connect?: WordFormWhereUniqueInput
    update?: XOR<XOR<WordFormUpdateToOneWithWhereWithoutWordInput, WordFormUpdateWithoutWordInput>, WordFormUncheckedUpdateWithoutWordInput>
  }

  export type WordExamTagUpdateManyWithoutWordNestedInput = {
    create?: XOR<WordExamTagCreateWithoutWordInput, WordExamTagUncheckedCreateWithoutWordInput> | WordExamTagCreateWithoutWordInput[] | WordExamTagUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutWordInput | WordExamTagCreateOrConnectWithoutWordInput[]
    upsert?: WordExamTagUpsertWithWhereUniqueWithoutWordInput | WordExamTagUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: WordExamTagCreateManyWordInputEnvelope
    set?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    disconnect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    delete?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    update?: WordExamTagUpdateWithWhereUniqueWithoutWordInput | WordExamTagUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: WordExamTagUpdateManyWithWhereWithoutWordInput | WordExamTagUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
  }

  export type WordSceneRelationUpdateManyWithoutWordNestedInput = {
    create?: XOR<WordSceneRelationCreateWithoutWordInput, WordSceneRelationUncheckedCreateWithoutWordInput> | WordSceneRelationCreateWithoutWordInput[] | WordSceneRelationUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutWordInput | WordSceneRelationCreateOrConnectWithoutWordInput[]
    upsert?: WordSceneRelationUpsertWithWhereUniqueWithoutWordInput | WordSceneRelationUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: WordSceneRelationCreateManyWordInputEnvelope
    set?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    disconnect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    delete?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    update?: WordSceneRelationUpdateWithWhereUniqueWithoutWordInput | WordSceneRelationUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: WordSceneRelationUpdateManyWithWhereWithoutWordInput | WordSceneRelationUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
  }

  export type LearningRecordUpdateManyWithoutWordNestedInput = {
    create?: XOR<LearningRecordCreateWithoutWordInput, LearningRecordUncheckedCreateWithoutWordInput> | LearningRecordCreateWithoutWordInput[] | LearningRecordUncheckedCreateWithoutWordInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutWordInput | LearningRecordCreateOrConnectWithoutWordInput[]
    upsert?: LearningRecordUpsertWithWhereUniqueWithoutWordInput | LearningRecordUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: LearningRecordCreateManyWordInputEnvelope
    set?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    disconnect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    delete?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    update?: LearningRecordUpdateWithWhereUniqueWithoutWordInput | LearningRecordUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: LearningRecordUpdateManyWithWhereWithoutWordInput | LearningRecordUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: LearningRecordScalarWhereInput | LearningRecordScalarWhereInput[]
  }

  export type WordSenseUncheckedUpdateManyWithoutWordNestedInput = {
    create?: XOR<WordSenseCreateWithoutWordInput, WordSenseUncheckedCreateWithoutWordInput> | WordSenseCreateWithoutWordInput[] | WordSenseUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSenseCreateOrConnectWithoutWordInput | WordSenseCreateOrConnectWithoutWordInput[]
    upsert?: WordSenseUpsertWithWhereUniqueWithoutWordInput | WordSenseUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: WordSenseCreateManyWordInputEnvelope
    set?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    disconnect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    delete?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    connect?: WordSenseWhereUniqueInput | WordSenseWhereUniqueInput[]
    update?: WordSenseUpdateWithWhereUniqueWithoutWordInput | WordSenseUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: WordSenseUpdateManyWithWhereWithoutWordInput | WordSenseUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: WordSenseScalarWhereInput | WordSenseScalarWhereInput[]
  }

  export type WordFormUncheckedUpdateOneWithoutWordNestedInput = {
    create?: XOR<WordFormCreateWithoutWordInput, WordFormUncheckedCreateWithoutWordInput>
    connectOrCreate?: WordFormCreateOrConnectWithoutWordInput
    upsert?: WordFormUpsertWithoutWordInput
    disconnect?: WordFormWhereInput | boolean
    delete?: WordFormWhereInput | boolean
    connect?: WordFormWhereUniqueInput
    update?: XOR<XOR<WordFormUpdateToOneWithWhereWithoutWordInput, WordFormUpdateWithoutWordInput>, WordFormUncheckedUpdateWithoutWordInput>
  }

  export type WordExamTagUncheckedUpdateManyWithoutWordNestedInput = {
    create?: XOR<WordExamTagCreateWithoutWordInput, WordExamTagUncheckedCreateWithoutWordInput> | WordExamTagCreateWithoutWordInput[] | WordExamTagUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutWordInput | WordExamTagCreateOrConnectWithoutWordInput[]
    upsert?: WordExamTagUpsertWithWhereUniqueWithoutWordInput | WordExamTagUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: WordExamTagCreateManyWordInputEnvelope
    set?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    disconnect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    delete?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    update?: WordExamTagUpdateWithWhereUniqueWithoutWordInput | WordExamTagUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: WordExamTagUpdateManyWithWhereWithoutWordInput | WordExamTagUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
  }

  export type WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput = {
    create?: XOR<WordSceneRelationCreateWithoutWordInput, WordSceneRelationUncheckedCreateWithoutWordInput> | WordSceneRelationCreateWithoutWordInput[] | WordSceneRelationUncheckedCreateWithoutWordInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutWordInput | WordSceneRelationCreateOrConnectWithoutWordInput[]
    upsert?: WordSceneRelationUpsertWithWhereUniqueWithoutWordInput | WordSceneRelationUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: WordSceneRelationCreateManyWordInputEnvelope
    set?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    disconnect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    delete?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    update?: WordSceneRelationUpdateWithWhereUniqueWithoutWordInput | WordSceneRelationUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: WordSceneRelationUpdateManyWithWhereWithoutWordInput | WordSceneRelationUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
  }

  export type LearningRecordUncheckedUpdateManyWithoutWordNestedInput = {
    create?: XOR<LearningRecordCreateWithoutWordInput, LearningRecordUncheckedCreateWithoutWordInput> | LearningRecordCreateWithoutWordInput[] | LearningRecordUncheckedCreateWithoutWordInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutWordInput | LearningRecordCreateOrConnectWithoutWordInput[]
    upsert?: LearningRecordUpsertWithWhereUniqueWithoutWordInput | LearningRecordUpsertWithWhereUniqueWithoutWordInput[]
    createMany?: LearningRecordCreateManyWordInputEnvelope
    set?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    disconnect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    delete?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    update?: LearningRecordUpdateWithWhereUniqueWithoutWordInput | LearningRecordUpdateWithWhereUniqueWithoutWordInput[]
    updateMany?: LearningRecordUpdateManyWithWhereWithoutWordInput | LearningRecordUpdateManyWithWhereWithoutWordInput[]
    deleteMany?: LearningRecordScalarWhereInput | LearningRecordScalarWhereInput[]
  }

  export type WordCreateNestedOneWithoutSensesInput = {
    create?: XOR<WordCreateWithoutSensesInput, WordUncheckedCreateWithoutSensesInput>
    connectOrCreate?: WordCreateOrConnectWithoutSensesInput
    connect?: WordWhereUniqueInput
  }

  export type DataSourceCreateNestedOneWithoutSensesInput = {
    create?: XOR<DataSourceCreateWithoutSensesInput, DataSourceUncheckedCreateWithoutSensesInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutSensesInput
    connect?: DataSourceWhereUniqueInput
  }

  export type WordSceneRelationCreateNestedManyWithoutSenseInput = {
    create?: XOR<WordSceneRelationCreateWithoutSenseInput, WordSceneRelationUncheckedCreateWithoutSenseInput> | WordSceneRelationCreateWithoutSenseInput[] | WordSceneRelationUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSenseInput | WordSceneRelationCreateOrConnectWithoutSenseInput[]
    createMany?: WordSceneRelationCreateManySenseInputEnvelope
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
  }

  export type LearningRecordCreateNestedManyWithoutSenseInput = {
    create?: XOR<LearningRecordCreateWithoutSenseInput, LearningRecordUncheckedCreateWithoutSenseInput> | LearningRecordCreateWithoutSenseInput[] | LearningRecordUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutSenseInput | LearningRecordCreateOrConnectWithoutSenseInput[]
    createMany?: LearningRecordCreateManySenseInputEnvelope
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
  }

  export type WordSceneRelationUncheckedCreateNestedManyWithoutSenseInput = {
    create?: XOR<WordSceneRelationCreateWithoutSenseInput, WordSceneRelationUncheckedCreateWithoutSenseInput> | WordSceneRelationCreateWithoutSenseInput[] | WordSceneRelationUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSenseInput | WordSceneRelationCreateOrConnectWithoutSenseInput[]
    createMany?: WordSceneRelationCreateManySenseInputEnvelope
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
  }

  export type LearningRecordUncheckedCreateNestedManyWithoutSenseInput = {
    create?: XOR<LearningRecordCreateWithoutSenseInput, LearningRecordUncheckedCreateWithoutSenseInput> | LearningRecordCreateWithoutSenseInput[] | LearningRecordUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutSenseInput | LearningRecordCreateOrConnectWithoutSenseInput[]
    createMany?: LearningRecordCreateManySenseInputEnvelope
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WordUpdateOneRequiredWithoutSensesNestedInput = {
    create?: XOR<WordCreateWithoutSensesInput, WordUncheckedCreateWithoutSensesInput>
    connectOrCreate?: WordCreateOrConnectWithoutSensesInput
    upsert?: WordUpsertWithoutSensesInput
    connect?: WordWhereUniqueInput
    update?: XOR<XOR<WordUpdateToOneWithWhereWithoutSensesInput, WordUpdateWithoutSensesInput>, WordUncheckedUpdateWithoutSensesInput>
  }

  export type DataSourceUpdateOneRequiredWithoutSensesNestedInput = {
    create?: XOR<DataSourceCreateWithoutSensesInput, DataSourceUncheckedCreateWithoutSensesInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutSensesInput
    upsert?: DataSourceUpsertWithoutSensesInput
    connect?: DataSourceWhereUniqueInput
    update?: XOR<XOR<DataSourceUpdateToOneWithWhereWithoutSensesInput, DataSourceUpdateWithoutSensesInput>, DataSourceUncheckedUpdateWithoutSensesInput>
  }

  export type WordSceneRelationUpdateManyWithoutSenseNestedInput = {
    create?: XOR<WordSceneRelationCreateWithoutSenseInput, WordSceneRelationUncheckedCreateWithoutSenseInput> | WordSceneRelationCreateWithoutSenseInput[] | WordSceneRelationUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSenseInput | WordSceneRelationCreateOrConnectWithoutSenseInput[]
    upsert?: WordSceneRelationUpsertWithWhereUniqueWithoutSenseInput | WordSceneRelationUpsertWithWhereUniqueWithoutSenseInput[]
    createMany?: WordSceneRelationCreateManySenseInputEnvelope
    set?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    disconnect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    delete?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    update?: WordSceneRelationUpdateWithWhereUniqueWithoutSenseInput | WordSceneRelationUpdateWithWhereUniqueWithoutSenseInput[]
    updateMany?: WordSceneRelationUpdateManyWithWhereWithoutSenseInput | WordSceneRelationUpdateManyWithWhereWithoutSenseInput[]
    deleteMany?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
  }

  export type LearningRecordUpdateManyWithoutSenseNestedInput = {
    create?: XOR<LearningRecordCreateWithoutSenseInput, LearningRecordUncheckedCreateWithoutSenseInput> | LearningRecordCreateWithoutSenseInput[] | LearningRecordUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutSenseInput | LearningRecordCreateOrConnectWithoutSenseInput[]
    upsert?: LearningRecordUpsertWithWhereUniqueWithoutSenseInput | LearningRecordUpsertWithWhereUniqueWithoutSenseInput[]
    createMany?: LearningRecordCreateManySenseInputEnvelope
    set?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    disconnect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    delete?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    update?: LearningRecordUpdateWithWhereUniqueWithoutSenseInput | LearningRecordUpdateWithWhereUniqueWithoutSenseInput[]
    updateMany?: LearningRecordUpdateManyWithWhereWithoutSenseInput | LearningRecordUpdateManyWithWhereWithoutSenseInput[]
    deleteMany?: LearningRecordScalarWhereInput | LearningRecordScalarWhereInput[]
  }

  export type WordSceneRelationUncheckedUpdateManyWithoutSenseNestedInput = {
    create?: XOR<WordSceneRelationCreateWithoutSenseInput, WordSceneRelationUncheckedCreateWithoutSenseInput> | WordSceneRelationCreateWithoutSenseInput[] | WordSceneRelationUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSenseInput | WordSceneRelationCreateOrConnectWithoutSenseInput[]
    upsert?: WordSceneRelationUpsertWithWhereUniqueWithoutSenseInput | WordSceneRelationUpsertWithWhereUniqueWithoutSenseInput[]
    createMany?: WordSceneRelationCreateManySenseInputEnvelope
    set?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    disconnect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    delete?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    update?: WordSceneRelationUpdateWithWhereUniqueWithoutSenseInput | WordSceneRelationUpdateWithWhereUniqueWithoutSenseInput[]
    updateMany?: WordSceneRelationUpdateManyWithWhereWithoutSenseInput | WordSceneRelationUpdateManyWithWhereWithoutSenseInput[]
    deleteMany?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
  }

  export type LearningRecordUncheckedUpdateManyWithoutSenseNestedInput = {
    create?: XOR<LearningRecordCreateWithoutSenseInput, LearningRecordUncheckedCreateWithoutSenseInput> | LearningRecordCreateWithoutSenseInput[] | LearningRecordUncheckedCreateWithoutSenseInput[]
    connectOrCreate?: LearningRecordCreateOrConnectWithoutSenseInput | LearningRecordCreateOrConnectWithoutSenseInput[]
    upsert?: LearningRecordUpsertWithWhereUniqueWithoutSenseInput | LearningRecordUpsertWithWhereUniqueWithoutSenseInput[]
    createMany?: LearningRecordCreateManySenseInputEnvelope
    set?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    disconnect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    delete?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    connect?: LearningRecordWhereUniqueInput | LearningRecordWhereUniqueInput[]
    update?: LearningRecordUpdateWithWhereUniqueWithoutSenseInput | LearningRecordUpdateWithWhereUniqueWithoutSenseInput[]
    updateMany?: LearningRecordUpdateManyWithWhereWithoutSenseInput | LearningRecordUpdateManyWithWhereWithoutSenseInput[]
    deleteMany?: LearningRecordScalarWhereInput | LearningRecordScalarWhereInput[]
  }

  export type WordCreateNestedOneWithoutFormInput = {
    create?: XOR<WordCreateWithoutFormInput, WordUncheckedCreateWithoutFormInput>
    connectOrCreate?: WordCreateOrConnectWithoutFormInput
    connect?: WordWhereUniqueInput
  }

  export type DataSourceCreateNestedOneWithoutFormsInput = {
    create?: XOR<DataSourceCreateWithoutFormsInput, DataSourceUncheckedCreateWithoutFormsInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutFormsInput
    connect?: DataSourceWhereUniqueInput
  }

  export type WordUpdateOneRequiredWithoutFormNestedInput = {
    create?: XOR<WordCreateWithoutFormInput, WordUncheckedCreateWithoutFormInput>
    connectOrCreate?: WordCreateOrConnectWithoutFormInput
    upsert?: WordUpsertWithoutFormInput
    connect?: WordWhereUniqueInput
    update?: XOR<XOR<WordUpdateToOneWithWhereWithoutFormInput, WordUpdateWithoutFormInput>, WordUncheckedUpdateWithoutFormInput>
  }

  export type DataSourceUpdateOneRequiredWithoutFormsNestedInput = {
    create?: XOR<DataSourceCreateWithoutFormsInput, DataSourceUncheckedCreateWithoutFormsInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutFormsInput
    upsert?: DataSourceUpsertWithoutFormsInput
    connect?: DataSourceWhereUniqueInput
    update?: XOR<XOR<DataSourceUpdateToOneWithWhereWithoutFormsInput, DataSourceUpdateWithoutFormsInput>, DataSourceUncheckedUpdateWithoutFormsInput>
  }

  export type WordExamTagCreateNestedManyWithoutExamInput = {
    create?: XOR<WordExamTagCreateWithoutExamInput, WordExamTagUncheckedCreateWithoutExamInput> | WordExamTagCreateWithoutExamInput[] | WordExamTagUncheckedCreateWithoutExamInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutExamInput | WordExamTagCreateOrConnectWithoutExamInput[]
    createMany?: WordExamTagCreateManyExamInputEnvelope
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
  }

  export type WordExamTagUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<WordExamTagCreateWithoutExamInput, WordExamTagUncheckedCreateWithoutExamInput> | WordExamTagCreateWithoutExamInput[] | WordExamTagUncheckedCreateWithoutExamInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutExamInput | WordExamTagCreateOrConnectWithoutExamInput[]
    createMany?: WordExamTagCreateManyExamInputEnvelope
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type WordExamTagUpdateManyWithoutExamNestedInput = {
    create?: XOR<WordExamTagCreateWithoutExamInput, WordExamTagUncheckedCreateWithoutExamInput> | WordExamTagCreateWithoutExamInput[] | WordExamTagUncheckedCreateWithoutExamInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutExamInput | WordExamTagCreateOrConnectWithoutExamInput[]
    upsert?: WordExamTagUpsertWithWhereUniqueWithoutExamInput | WordExamTagUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: WordExamTagCreateManyExamInputEnvelope
    set?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    disconnect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    delete?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    update?: WordExamTagUpdateWithWhereUniqueWithoutExamInput | WordExamTagUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: WordExamTagUpdateManyWithWhereWithoutExamInput | WordExamTagUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
  }

  export type WordExamTagUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<WordExamTagCreateWithoutExamInput, WordExamTagUncheckedCreateWithoutExamInput> | WordExamTagCreateWithoutExamInput[] | WordExamTagUncheckedCreateWithoutExamInput[]
    connectOrCreate?: WordExamTagCreateOrConnectWithoutExamInput | WordExamTagCreateOrConnectWithoutExamInput[]
    upsert?: WordExamTagUpsertWithWhereUniqueWithoutExamInput | WordExamTagUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: WordExamTagCreateManyExamInputEnvelope
    set?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    disconnect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    delete?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    connect?: WordExamTagWhereUniqueInput | WordExamTagWhereUniqueInput[]
    update?: WordExamTagUpdateWithWhereUniqueWithoutExamInput | WordExamTagUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: WordExamTagUpdateManyWithWhereWithoutExamInput | WordExamTagUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
  }

  export type WordCreateNestedOneWithoutExamTagsInput = {
    create?: XOR<WordCreateWithoutExamTagsInput, WordUncheckedCreateWithoutExamTagsInput>
    connectOrCreate?: WordCreateOrConnectWithoutExamTagsInput
    connect?: WordWhereUniqueInput
  }

  export type ExamCategoryCreateNestedOneWithoutTagsInput = {
    create?: XOR<ExamCategoryCreateWithoutTagsInput, ExamCategoryUncheckedCreateWithoutTagsInput>
    connectOrCreate?: ExamCategoryCreateOrConnectWithoutTagsInput
    connect?: ExamCategoryWhereUniqueInput
  }

  export type DataSourceCreateNestedOneWithoutExamTagsInput = {
    create?: XOR<DataSourceCreateWithoutExamTagsInput, DataSourceUncheckedCreateWithoutExamTagsInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutExamTagsInput
    connect?: DataSourceWhereUniqueInput
  }

  export type WordUpdateOneRequiredWithoutExamTagsNestedInput = {
    create?: XOR<WordCreateWithoutExamTagsInput, WordUncheckedCreateWithoutExamTagsInput>
    connectOrCreate?: WordCreateOrConnectWithoutExamTagsInput
    upsert?: WordUpsertWithoutExamTagsInput
    connect?: WordWhereUniqueInput
    update?: XOR<XOR<WordUpdateToOneWithWhereWithoutExamTagsInput, WordUpdateWithoutExamTagsInput>, WordUncheckedUpdateWithoutExamTagsInput>
  }

  export type ExamCategoryUpdateOneRequiredWithoutTagsNestedInput = {
    create?: XOR<ExamCategoryCreateWithoutTagsInput, ExamCategoryUncheckedCreateWithoutTagsInput>
    connectOrCreate?: ExamCategoryCreateOrConnectWithoutTagsInput
    upsert?: ExamCategoryUpsertWithoutTagsInput
    connect?: ExamCategoryWhereUniqueInput
    update?: XOR<XOR<ExamCategoryUpdateToOneWithWhereWithoutTagsInput, ExamCategoryUpdateWithoutTagsInput>, ExamCategoryUncheckedUpdateWithoutTagsInput>
  }

  export type DataSourceUpdateOneRequiredWithoutExamTagsNestedInput = {
    create?: XOR<DataSourceCreateWithoutExamTagsInput, DataSourceUncheckedCreateWithoutExamTagsInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutExamTagsInput
    upsert?: DataSourceUpsertWithoutExamTagsInput
    connect?: DataSourceWhereUniqueInput
    update?: XOR<XOR<DataSourceUpdateToOneWithWhereWithoutExamTagsInput, DataSourceUpdateWithoutExamTagsInput>, DataSourceUncheckedUpdateWithoutExamTagsInput>
  }

  export type DataSourceCreateNestedOneWithoutSceneNotesInput = {
    create?: XOR<DataSourceCreateWithoutSceneNotesInput, DataSourceUncheckedCreateWithoutSceneNotesInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutSceneNotesInput
    connect?: DataSourceWhereUniqueInput
  }

  export type WordSceneRelationCreateNestedManyWithoutSceneInput = {
    create?: XOR<WordSceneRelationCreateWithoutSceneInput, WordSceneRelationUncheckedCreateWithoutSceneInput> | WordSceneRelationCreateWithoutSceneInput[] | WordSceneRelationUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSceneInput | WordSceneRelationCreateOrConnectWithoutSceneInput[]
    createMany?: WordSceneRelationCreateManySceneInputEnvelope
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
  }

  export type RecommendationLogCreateNestedManyWithoutSceneInput = {
    create?: XOR<RecommendationLogCreateWithoutSceneInput, RecommendationLogUncheckedCreateWithoutSceneInput> | RecommendationLogCreateWithoutSceneInput[] | RecommendationLogUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: RecommendationLogCreateOrConnectWithoutSceneInput | RecommendationLogCreateOrConnectWithoutSceneInput[]
    createMany?: RecommendationLogCreateManySceneInputEnvelope
    connect?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
  }

  export type WordSceneRelationUncheckedCreateNestedManyWithoutSceneInput = {
    create?: XOR<WordSceneRelationCreateWithoutSceneInput, WordSceneRelationUncheckedCreateWithoutSceneInput> | WordSceneRelationCreateWithoutSceneInput[] | WordSceneRelationUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSceneInput | WordSceneRelationCreateOrConnectWithoutSceneInput[]
    createMany?: WordSceneRelationCreateManySceneInputEnvelope
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
  }

  export type RecommendationLogUncheckedCreateNestedManyWithoutSceneInput = {
    create?: XOR<RecommendationLogCreateWithoutSceneInput, RecommendationLogUncheckedCreateWithoutSceneInput> | RecommendationLogCreateWithoutSceneInput[] | RecommendationLogUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: RecommendationLogCreateOrConnectWithoutSceneInput | RecommendationLogCreateOrConnectWithoutSceneInput[]
    createMany?: RecommendationLogCreateManySceneInputEnvelope
    connect?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
  }

  export type DataSourceUpdateOneWithoutSceneNotesNestedInput = {
    create?: XOR<DataSourceCreateWithoutSceneNotesInput, DataSourceUncheckedCreateWithoutSceneNotesInput>
    connectOrCreate?: DataSourceCreateOrConnectWithoutSceneNotesInput
    upsert?: DataSourceUpsertWithoutSceneNotesInput
    disconnect?: DataSourceWhereInput | boolean
    delete?: DataSourceWhereInput | boolean
    connect?: DataSourceWhereUniqueInput
    update?: XOR<XOR<DataSourceUpdateToOneWithWhereWithoutSceneNotesInput, DataSourceUpdateWithoutSceneNotesInput>, DataSourceUncheckedUpdateWithoutSceneNotesInput>
  }

  export type WordSceneRelationUpdateManyWithoutSceneNestedInput = {
    create?: XOR<WordSceneRelationCreateWithoutSceneInput, WordSceneRelationUncheckedCreateWithoutSceneInput> | WordSceneRelationCreateWithoutSceneInput[] | WordSceneRelationUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSceneInput | WordSceneRelationCreateOrConnectWithoutSceneInput[]
    upsert?: WordSceneRelationUpsertWithWhereUniqueWithoutSceneInput | WordSceneRelationUpsertWithWhereUniqueWithoutSceneInput[]
    createMany?: WordSceneRelationCreateManySceneInputEnvelope
    set?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    disconnect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    delete?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    update?: WordSceneRelationUpdateWithWhereUniqueWithoutSceneInput | WordSceneRelationUpdateWithWhereUniqueWithoutSceneInput[]
    updateMany?: WordSceneRelationUpdateManyWithWhereWithoutSceneInput | WordSceneRelationUpdateManyWithWhereWithoutSceneInput[]
    deleteMany?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
  }

  export type RecommendationLogUpdateManyWithoutSceneNestedInput = {
    create?: XOR<RecommendationLogCreateWithoutSceneInput, RecommendationLogUncheckedCreateWithoutSceneInput> | RecommendationLogCreateWithoutSceneInput[] | RecommendationLogUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: RecommendationLogCreateOrConnectWithoutSceneInput | RecommendationLogCreateOrConnectWithoutSceneInput[]
    upsert?: RecommendationLogUpsertWithWhereUniqueWithoutSceneInput | RecommendationLogUpsertWithWhereUniqueWithoutSceneInput[]
    createMany?: RecommendationLogCreateManySceneInputEnvelope
    set?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    disconnect?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    delete?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    connect?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    update?: RecommendationLogUpdateWithWhereUniqueWithoutSceneInput | RecommendationLogUpdateWithWhereUniqueWithoutSceneInput[]
    updateMany?: RecommendationLogUpdateManyWithWhereWithoutSceneInput | RecommendationLogUpdateManyWithWhereWithoutSceneInput[]
    deleteMany?: RecommendationLogScalarWhereInput | RecommendationLogScalarWhereInput[]
  }

  export type WordSceneRelationUncheckedUpdateManyWithoutSceneNestedInput = {
    create?: XOR<WordSceneRelationCreateWithoutSceneInput, WordSceneRelationUncheckedCreateWithoutSceneInput> | WordSceneRelationCreateWithoutSceneInput[] | WordSceneRelationUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: WordSceneRelationCreateOrConnectWithoutSceneInput | WordSceneRelationCreateOrConnectWithoutSceneInput[]
    upsert?: WordSceneRelationUpsertWithWhereUniqueWithoutSceneInput | WordSceneRelationUpsertWithWhereUniqueWithoutSceneInput[]
    createMany?: WordSceneRelationCreateManySceneInputEnvelope
    set?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    disconnect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    delete?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    connect?: WordSceneRelationWhereUniqueInput | WordSceneRelationWhereUniqueInput[]
    update?: WordSceneRelationUpdateWithWhereUniqueWithoutSceneInput | WordSceneRelationUpdateWithWhereUniqueWithoutSceneInput[]
    updateMany?: WordSceneRelationUpdateManyWithWhereWithoutSceneInput | WordSceneRelationUpdateManyWithWhereWithoutSceneInput[]
    deleteMany?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
  }

  export type RecommendationLogUncheckedUpdateManyWithoutSceneNestedInput = {
    create?: XOR<RecommendationLogCreateWithoutSceneInput, RecommendationLogUncheckedCreateWithoutSceneInput> | RecommendationLogCreateWithoutSceneInput[] | RecommendationLogUncheckedCreateWithoutSceneInput[]
    connectOrCreate?: RecommendationLogCreateOrConnectWithoutSceneInput | RecommendationLogCreateOrConnectWithoutSceneInput[]
    upsert?: RecommendationLogUpsertWithWhereUniqueWithoutSceneInput | RecommendationLogUpsertWithWhereUniqueWithoutSceneInput[]
    createMany?: RecommendationLogCreateManySceneInputEnvelope
    set?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    disconnect?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    delete?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    connect?: RecommendationLogWhereUniqueInput | RecommendationLogWhereUniqueInput[]
    update?: RecommendationLogUpdateWithWhereUniqueWithoutSceneInput | RecommendationLogUpdateWithWhereUniqueWithoutSceneInput[]
    updateMany?: RecommendationLogUpdateManyWithWhereWithoutSceneInput | RecommendationLogUpdateManyWithWhereWithoutSceneInput[]
    deleteMany?: RecommendationLogScalarWhereInput | RecommendationLogScalarWhereInput[]
  }

  export type WordCreateNestedOneWithoutSceneLinksInput = {
    create?: XOR<WordCreateWithoutSceneLinksInput, WordUncheckedCreateWithoutSceneLinksInput>
    connectOrCreate?: WordCreateOrConnectWithoutSceneLinksInput
    connect?: WordWhereUniqueInput
  }

  export type WordSenseCreateNestedOneWithoutSceneLinksInput = {
    create?: XOR<WordSenseCreateWithoutSceneLinksInput, WordSenseUncheckedCreateWithoutSceneLinksInput>
    connectOrCreate?: WordSenseCreateOrConnectWithoutSceneLinksInput
    connect?: WordSenseWhereUniqueInput
  }

  export type SceneCategoryCreateNestedOneWithoutWordsInput = {
    create?: XOR<SceneCategoryCreateWithoutWordsInput, SceneCategoryUncheckedCreateWithoutWordsInput>
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutWordsInput
    connect?: SceneCategoryWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WordUpdateOneRequiredWithoutSceneLinksNestedInput = {
    create?: XOR<WordCreateWithoutSceneLinksInput, WordUncheckedCreateWithoutSceneLinksInput>
    connectOrCreate?: WordCreateOrConnectWithoutSceneLinksInput
    upsert?: WordUpsertWithoutSceneLinksInput
    connect?: WordWhereUniqueInput
    update?: XOR<XOR<WordUpdateToOneWithWhereWithoutSceneLinksInput, WordUpdateWithoutSceneLinksInput>, WordUncheckedUpdateWithoutSceneLinksInput>
  }

  export type WordSenseUpdateOneWithoutSceneLinksNestedInput = {
    create?: XOR<WordSenseCreateWithoutSceneLinksInput, WordSenseUncheckedCreateWithoutSceneLinksInput>
    connectOrCreate?: WordSenseCreateOrConnectWithoutSceneLinksInput
    upsert?: WordSenseUpsertWithoutSceneLinksInput
    disconnect?: WordSenseWhereInput | boolean
    delete?: WordSenseWhereInput | boolean
    connect?: WordSenseWhereUniqueInput
    update?: XOR<XOR<WordSenseUpdateToOneWithWhereWithoutSceneLinksInput, WordSenseUpdateWithoutSceneLinksInput>, WordSenseUncheckedUpdateWithoutSceneLinksInput>
  }

  export type SceneCategoryUpdateOneRequiredWithoutWordsNestedInput = {
    create?: XOR<SceneCategoryCreateWithoutWordsInput, SceneCategoryUncheckedCreateWithoutWordsInput>
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutWordsInput
    upsert?: SceneCategoryUpsertWithoutWordsInput
    connect?: SceneCategoryWhereUniqueInput
    update?: XOR<XOR<SceneCategoryUpdateToOneWithWhereWithoutWordsInput, SceneCategoryUpdateWithoutWordsInput>, SceneCategoryUncheckedUpdateWithoutWordsInput>
  }

  export type WordCreateNestedOneWithoutRecordsInput = {
    create?: XOR<WordCreateWithoutRecordsInput, WordUncheckedCreateWithoutRecordsInput>
    connectOrCreate?: WordCreateOrConnectWithoutRecordsInput
    connect?: WordWhereUniqueInput
  }

  export type WordSenseCreateNestedOneWithoutRecordsInput = {
    create?: XOR<WordSenseCreateWithoutRecordsInput, WordSenseUncheckedCreateWithoutRecordsInput>
    connectOrCreate?: WordSenseCreateOrConnectWithoutRecordsInput
    connect?: WordSenseWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type WordUpdateOneRequiredWithoutRecordsNestedInput = {
    create?: XOR<WordCreateWithoutRecordsInput, WordUncheckedCreateWithoutRecordsInput>
    connectOrCreate?: WordCreateOrConnectWithoutRecordsInput
    upsert?: WordUpsertWithoutRecordsInput
    connect?: WordWhereUniqueInput
    update?: XOR<XOR<WordUpdateToOneWithWhereWithoutRecordsInput, WordUpdateWithoutRecordsInput>, WordUncheckedUpdateWithoutRecordsInput>
  }

  export type WordSenseUpdateOneWithoutRecordsNestedInput = {
    create?: XOR<WordSenseCreateWithoutRecordsInput, WordSenseUncheckedCreateWithoutRecordsInput>
    connectOrCreate?: WordSenseCreateOrConnectWithoutRecordsInput
    upsert?: WordSenseUpsertWithoutRecordsInput
    disconnect?: WordSenseWhereInput | boolean
    delete?: WordSenseWhereInput | boolean
    connect?: WordSenseWhereUniqueInput
    update?: XOR<XOR<WordSenseUpdateToOneWithWhereWithoutRecordsInput, WordSenseUpdateWithoutRecordsInput>, WordSenseUncheckedUpdateWithoutRecordsInput>
  }

  export type SceneCategoryCreateNestedOneWithoutLogsInput = {
    create?: XOR<SceneCategoryCreateWithoutLogsInput, SceneCategoryUncheckedCreateWithoutLogsInput>
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutLogsInput
    connect?: SceneCategoryWhereUniqueInput
  }

  export type SceneCategoryUpdateOneRequiredWithoutLogsNestedInput = {
    create?: XOR<SceneCategoryCreateWithoutLogsInput, SceneCategoryUncheckedCreateWithoutLogsInput>
    connectOrCreate?: SceneCategoryCreateOrConnectWithoutLogsInput
    upsert?: SceneCategoryUpsertWithoutLogsInput
    connect?: SceneCategoryWhereUniqueInput
    update?: XOR<XOR<SceneCategoryUpdateToOneWithWhereWithoutLogsInput, SceneCategoryUpdateWithoutLogsInput>, SceneCategoryUncheckedUpdateWithoutLogsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type WordCreateWithoutSourceInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseCreateNestedManyWithoutWordInput
    form?: WordFormCreateNestedOneWithoutWordInput
    examTags?: WordExamTagCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutWordInput
    records?: LearningRecordCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateWithoutSourceInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseUncheckedCreateNestedManyWithoutWordInput
    form?: WordFormUncheckedCreateNestedOneWithoutWordInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutWordInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordCreateOrConnectWithoutSourceInput = {
    where: WordWhereUniqueInput
    create: XOR<WordCreateWithoutSourceInput, WordUncheckedCreateWithoutSourceInput>
  }

  export type WordCreateManySourceInputEnvelope = {
    data: WordCreateManySourceInput | WordCreateManySourceInput[]
  }

  export type WordSenseCreateWithoutSourceInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSensesInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutSenseInput
    records?: LearningRecordCreateNestedManyWithoutSenseInput
  }

  export type WordSenseUncheckedCreateWithoutSourceInput = {
    id?: string
    wordId: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutSenseInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutSenseInput
  }

  export type WordSenseCreateOrConnectWithoutSourceInput = {
    where: WordSenseWhereUniqueInput
    create: XOR<WordSenseCreateWithoutSourceInput, WordSenseUncheckedCreateWithoutSourceInput>
  }

  export type WordSenseCreateManySourceInputEnvelope = {
    data: WordSenseCreateManySourceInput | WordSenseCreateManySourceInput[]
  }

  export type WordFormCreateWithoutSourceInput = {
    id?: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutFormInput
  }

  export type WordFormUncheckedCreateWithoutSourceInput = {
    id?: string
    wordId: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    createdAt?: Date | string
  }

  export type WordFormCreateOrConnectWithoutSourceInput = {
    where: WordFormWhereUniqueInput
    create: XOR<WordFormCreateWithoutSourceInput, WordFormUncheckedCreateWithoutSourceInput>
  }

  export type WordFormCreateManySourceInputEnvelope = {
    data: WordFormCreateManySourceInput | WordFormCreateManySourceInput[]
  }

  export type WordExamTagCreateWithoutSourceInput = {
    id?: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutExamTagsInput
    exam: ExamCategoryCreateNestedOneWithoutTagsInput
  }

  export type WordExamTagUncheckedCreateWithoutSourceInput = {
    id?: string
    wordId: string
    examId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    createdAt?: Date | string
  }

  export type WordExamTagCreateOrConnectWithoutSourceInput = {
    where: WordExamTagWhereUniqueInput
    create: XOR<WordExamTagCreateWithoutSourceInput, WordExamTagUncheckedCreateWithoutSourceInput>
  }

  export type WordExamTagCreateManySourceInputEnvelope = {
    data: WordExamTagCreateManySourceInput | WordExamTagCreateManySourceInput[]
  }

  export type SceneCategoryCreateWithoutSourceInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    createdAt?: Date | string
    words?: WordSceneRelationCreateNestedManyWithoutSceneInput
    logs?: RecommendationLogCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryUncheckedCreateWithoutSourceInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    createdAt?: Date | string
    words?: WordSceneRelationUncheckedCreateNestedManyWithoutSceneInput
    logs?: RecommendationLogUncheckedCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryCreateOrConnectWithoutSourceInput = {
    where: SceneCategoryWhereUniqueInput
    create: XOR<SceneCategoryCreateWithoutSourceInput, SceneCategoryUncheckedCreateWithoutSourceInput>
  }

  export type SceneCategoryCreateManySourceInputEnvelope = {
    data: SceneCategoryCreateManySourceInput | SceneCategoryCreateManySourceInput[]
  }

  export type WordUpsertWithWhereUniqueWithoutSourceInput = {
    where: WordWhereUniqueInput
    update: XOR<WordUpdateWithoutSourceInput, WordUncheckedUpdateWithoutSourceInput>
    create: XOR<WordCreateWithoutSourceInput, WordUncheckedCreateWithoutSourceInput>
  }

  export type WordUpdateWithWhereUniqueWithoutSourceInput = {
    where: WordWhereUniqueInput
    data: XOR<WordUpdateWithoutSourceInput, WordUncheckedUpdateWithoutSourceInput>
  }

  export type WordUpdateManyWithWhereWithoutSourceInput = {
    where: WordScalarWhereInput
    data: XOR<WordUpdateManyMutationInput, WordUncheckedUpdateManyWithoutSourceInput>
  }

  export type WordScalarWhereInput = {
    AND?: WordScalarWhereInput | WordScalarWhereInput[]
    OR?: WordScalarWhereInput[]
    NOT?: WordScalarWhereInput | WordScalarWhereInput[]
    id?: StringFilter<"Word"> | string
    word?: StringFilter<"Word"> | string
    lemma?: StringFilter<"Word"> | string
    phoneticUk?: StringNullableFilter<"Word"> | string | null
    phoneticUs?: StringNullableFilter<"Word"> | string | null
    frequency?: IntNullableFilter<"Word"> | number | null
    frequencySource?: StringNullableFilter<"Word"> | string | null
    difficulty?: IntNullableFilter<"Word"> | number | null
    posList?: StringFilter<"Word"> | string
    transRaw?: StringNullableFilter<"Word"> | string | null
    defRaw?: StringNullableFilter<"Word"> | string | null
    sourceId?: StringFilter<"Word"> | string
    reviewStatus?: StringFilter<"Word"> | string
    createdAt?: DateTimeFilter<"Word"> | Date | string
    updatedAt?: DateTimeFilter<"Word"> | Date | string
  }

  export type WordSenseUpsertWithWhereUniqueWithoutSourceInput = {
    where: WordSenseWhereUniqueInput
    update: XOR<WordSenseUpdateWithoutSourceInput, WordSenseUncheckedUpdateWithoutSourceInput>
    create: XOR<WordSenseCreateWithoutSourceInput, WordSenseUncheckedCreateWithoutSourceInput>
  }

  export type WordSenseUpdateWithWhereUniqueWithoutSourceInput = {
    where: WordSenseWhereUniqueInput
    data: XOR<WordSenseUpdateWithoutSourceInput, WordSenseUncheckedUpdateWithoutSourceInput>
  }

  export type WordSenseUpdateManyWithWhereWithoutSourceInput = {
    where: WordSenseScalarWhereInput
    data: XOR<WordSenseUpdateManyMutationInput, WordSenseUncheckedUpdateManyWithoutSourceInput>
  }

  export type WordSenseScalarWhereInput = {
    AND?: WordSenseScalarWhereInput | WordSenseScalarWhereInput[]
    OR?: WordSenseScalarWhereInput[]
    NOT?: WordSenseScalarWhereInput | WordSenseScalarWhereInput[]
    id?: StringFilter<"WordSense"> | string
    wordId?: StringFilter<"WordSense"> | string
    pos?: StringFilter<"WordSense"> | string
    definitionEn?: StringNullableFilter<"WordSense"> | string | null
    glossZh?: StringNullableFilter<"WordSense"> | string | null
    senseType?: StringFilter<"WordSense"> | string
    senseRank?: IntFilter<"WordSense"> | number
    relations?: StringNullableFilter<"WordSense"> | string | null
    synsetId?: StringNullableFilter<"WordSense"> | string | null
    lexFile?: StringNullableFilter<"WordSense"> | string | null
    examples?: StringNullableFilter<"WordSense"> | string | null
    sourceId?: StringFilter<"WordSense"> | string
    createdAt?: DateTimeFilter<"WordSense"> | Date | string
  }

  export type WordFormUpsertWithWhereUniqueWithoutSourceInput = {
    where: WordFormWhereUniqueInput
    update: XOR<WordFormUpdateWithoutSourceInput, WordFormUncheckedUpdateWithoutSourceInput>
    create: XOR<WordFormCreateWithoutSourceInput, WordFormUncheckedCreateWithoutSourceInput>
  }

  export type WordFormUpdateWithWhereUniqueWithoutSourceInput = {
    where: WordFormWhereUniqueInput
    data: XOR<WordFormUpdateWithoutSourceInput, WordFormUncheckedUpdateWithoutSourceInput>
  }

  export type WordFormUpdateManyWithWhereWithoutSourceInput = {
    where: WordFormScalarWhereInput
    data: XOR<WordFormUpdateManyMutationInput, WordFormUncheckedUpdateManyWithoutSourceInput>
  }

  export type WordFormScalarWhereInput = {
    AND?: WordFormScalarWhereInput | WordFormScalarWhereInput[]
    OR?: WordFormScalarWhereInput[]
    NOT?: WordFormScalarWhereInput | WordFormScalarWhereInput[]
    id?: StringFilter<"WordForm"> | string
    wordId?: StringFilter<"WordForm"> | string
    past?: StringNullableFilter<"WordForm"> | string | null
    pastParticiple?: StringNullableFilter<"WordForm"> | string | null
    presentParticiple?: StringNullableFilter<"WordForm"> | string | null
    thirdPerson?: StringNullableFilter<"WordForm"> | string | null
    plural?: StringNullableFilter<"WordForm"> | string | null
    comparative?: StringNullableFilter<"WordForm"> | string | null
    superlative?: StringNullableFilter<"WordForm"> | string | null
    other?: StringNullableFilter<"WordForm"> | string | null
    sourceId?: StringFilter<"WordForm"> | string
    createdAt?: DateTimeFilter<"WordForm"> | Date | string
  }

  export type WordExamTagUpsertWithWhereUniqueWithoutSourceInput = {
    where: WordExamTagWhereUniqueInput
    update: XOR<WordExamTagUpdateWithoutSourceInput, WordExamTagUncheckedUpdateWithoutSourceInput>
    create: XOR<WordExamTagCreateWithoutSourceInput, WordExamTagUncheckedCreateWithoutSourceInput>
  }

  export type WordExamTagUpdateWithWhereUniqueWithoutSourceInput = {
    where: WordExamTagWhereUniqueInput
    data: XOR<WordExamTagUpdateWithoutSourceInput, WordExamTagUncheckedUpdateWithoutSourceInput>
  }

  export type WordExamTagUpdateManyWithWhereWithoutSourceInput = {
    where: WordExamTagScalarWhereInput
    data: XOR<WordExamTagUpdateManyMutationInput, WordExamTagUncheckedUpdateManyWithoutSourceInput>
  }

  export type WordExamTagScalarWhereInput = {
    AND?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
    OR?: WordExamTagScalarWhereInput[]
    NOT?: WordExamTagScalarWhereInput | WordExamTagScalarWhereInput[]
    id?: StringFilter<"WordExamTag"> | string
    wordId?: StringFilter<"WordExamTag"> | string
    examId?: StringFilter<"WordExamTag"> | string
    tagSource?: StringFilter<"WordExamTag"> | string
    verified?: BoolFilter<"WordExamTag"> | boolean
    examFrequency?: IntNullableFilter<"WordExamTag"> | number | null
    frequencyScope?: StringNullableFilter<"WordExamTag"> | string | null
    sourceId?: StringFilter<"WordExamTag"> | string
    createdAt?: DateTimeFilter<"WordExamTag"> | Date | string
  }

  export type SceneCategoryUpsertWithWhereUniqueWithoutSourceInput = {
    where: SceneCategoryWhereUniqueInput
    update: XOR<SceneCategoryUpdateWithoutSourceInput, SceneCategoryUncheckedUpdateWithoutSourceInput>
    create: XOR<SceneCategoryCreateWithoutSourceInput, SceneCategoryUncheckedCreateWithoutSourceInput>
  }

  export type SceneCategoryUpdateWithWhereUniqueWithoutSourceInput = {
    where: SceneCategoryWhereUniqueInput
    data: XOR<SceneCategoryUpdateWithoutSourceInput, SceneCategoryUncheckedUpdateWithoutSourceInput>
  }

  export type SceneCategoryUpdateManyWithWhereWithoutSourceInput = {
    where: SceneCategoryScalarWhereInput
    data: XOR<SceneCategoryUpdateManyMutationInput, SceneCategoryUncheckedUpdateManyWithoutSourceInput>
  }

  export type SceneCategoryScalarWhereInput = {
    AND?: SceneCategoryScalarWhereInput | SceneCategoryScalarWhereInput[]
    OR?: SceneCategoryScalarWhereInput[]
    NOT?: SceneCategoryScalarWhereInput | SceneCategoryScalarWhereInput[]
    id?: StringFilter<"SceneCategory"> | string
    slug?: StringFilter<"SceneCategory"> | string
    nameZh?: StringFilter<"SceneCategory"> | string
    nameEn?: StringFilter<"SceneCategory"> | string
    groupSlug?: StringFilter<"SceneCategory"> | string
    groupNameZh?: StringFilter<"SceneCategory"> | string
    keywords?: StringFilter<"SceneCategory"> | string
    description?: StringFilter<"SceneCategory"> | string
    sortOrder?: IntFilter<"SceneCategory"> | number
    sourceId?: StringNullableFilter<"SceneCategory"> | string | null
    createdAt?: DateTimeFilter<"SceneCategory"> | Date | string
  }

  export type DataSourceCreateWithoutWordsInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    senses?: WordSenseCreateNestedManyWithoutSourceInput
    forms?: WordFormCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUncheckedCreateWithoutWordsInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    senses?: WordSenseUncheckedCreateNestedManyWithoutSourceInput
    forms?: WordFormUncheckedCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryUncheckedCreateNestedManyWithoutSourceInput
  }

  export type DataSourceCreateOrConnectWithoutWordsInput = {
    where: DataSourceWhereUniqueInput
    create: XOR<DataSourceCreateWithoutWordsInput, DataSourceUncheckedCreateWithoutWordsInput>
  }

  export type WordSenseCreateWithoutWordInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
    source: DataSourceCreateNestedOneWithoutSensesInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutSenseInput
    records?: LearningRecordCreateNestedManyWithoutSenseInput
  }

  export type WordSenseUncheckedCreateWithoutWordInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    sourceId: string
    createdAt?: Date | string
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutSenseInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutSenseInput
  }

  export type WordSenseCreateOrConnectWithoutWordInput = {
    where: WordSenseWhereUniqueInput
    create: XOR<WordSenseCreateWithoutWordInput, WordSenseUncheckedCreateWithoutWordInput>
  }

  export type WordSenseCreateManyWordInputEnvelope = {
    data: WordSenseCreateManyWordInput | WordSenseCreateManyWordInput[]
  }

  export type WordFormCreateWithoutWordInput = {
    id?: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    createdAt?: Date | string
    source: DataSourceCreateNestedOneWithoutFormsInput
  }

  export type WordFormUncheckedCreateWithoutWordInput = {
    id?: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordFormCreateOrConnectWithoutWordInput = {
    where: WordFormWhereUniqueInput
    create: XOR<WordFormCreateWithoutWordInput, WordFormUncheckedCreateWithoutWordInput>
  }

  export type WordExamTagCreateWithoutWordInput = {
    id?: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    createdAt?: Date | string
    exam: ExamCategoryCreateNestedOneWithoutTagsInput
    source: DataSourceCreateNestedOneWithoutExamTagsInput
  }

  export type WordExamTagUncheckedCreateWithoutWordInput = {
    id?: string
    examId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordExamTagCreateOrConnectWithoutWordInput = {
    where: WordExamTagWhereUniqueInput
    create: XOR<WordExamTagCreateWithoutWordInput, WordExamTagUncheckedCreateWithoutWordInput>
  }

  export type WordExamTagCreateManyWordInputEnvelope = {
    data: WordExamTagCreateManyWordInput | WordExamTagCreateManyWordInput[]
  }

  export type WordSceneRelationCreateWithoutWordInput = {
    id?: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
    sense?: WordSenseCreateNestedOneWithoutSceneLinksInput
    scene: SceneCategoryCreateNestedOneWithoutWordsInput
  }

  export type WordSceneRelationUncheckedCreateWithoutWordInput = {
    id?: string
    senseId?: string | null
    sceneId: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type WordSceneRelationCreateOrConnectWithoutWordInput = {
    where: WordSceneRelationWhereUniqueInput
    create: XOR<WordSceneRelationCreateWithoutWordInput, WordSceneRelationUncheckedCreateWithoutWordInput>
  }

  export type WordSceneRelationCreateManyWordInputEnvelope = {
    data: WordSceneRelationCreateManyWordInput | WordSceneRelationCreateManyWordInput[]
  }

  export type LearningRecordCreateWithoutWordInput = {
    id?: string
    userKey: string
    senseKey?: string
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    sense?: WordSenseCreateNestedOneWithoutRecordsInput
  }

  export type LearningRecordUncheckedCreateWithoutWordInput = {
    id?: string
    userKey: string
    senseKey?: string
    senseId?: string | null
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LearningRecordCreateOrConnectWithoutWordInput = {
    where: LearningRecordWhereUniqueInput
    create: XOR<LearningRecordCreateWithoutWordInput, LearningRecordUncheckedCreateWithoutWordInput>
  }

  export type LearningRecordCreateManyWordInputEnvelope = {
    data: LearningRecordCreateManyWordInput | LearningRecordCreateManyWordInput[]
  }

  export type DataSourceUpsertWithoutWordsInput = {
    update: XOR<DataSourceUpdateWithoutWordsInput, DataSourceUncheckedUpdateWithoutWordsInput>
    create: XOR<DataSourceCreateWithoutWordsInput, DataSourceUncheckedCreateWithoutWordsInput>
    where?: DataSourceWhereInput
  }

  export type DataSourceUpdateToOneWithWhereWithoutWordsInput = {
    where?: DataSourceWhereInput
    data: XOR<DataSourceUpdateWithoutWordsInput, DataSourceUncheckedUpdateWithoutWordsInput>
  }

  export type DataSourceUpdateWithoutWordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    senses?: WordSenseUpdateManyWithoutSourceNestedInput
    forms?: WordFormUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceUncheckedUpdateWithoutWordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    senses?: WordSenseUncheckedUpdateManyWithoutSourceNestedInput
    forms?: WordFormUncheckedUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type WordSenseUpsertWithWhereUniqueWithoutWordInput = {
    where: WordSenseWhereUniqueInput
    update: XOR<WordSenseUpdateWithoutWordInput, WordSenseUncheckedUpdateWithoutWordInput>
    create: XOR<WordSenseCreateWithoutWordInput, WordSenseUncheckedCreateWithoutWordInput>
  }

  export type WordSenseUpdateWithWhereUniqueWithoutWordInput = {
    where: WordSenseWhereUniqueInput
    data: XOR<WordSenseUpdateWithoutWordInput, WordSenseUncheckedUpdateWithoutWordInput>
  }

  export type WordSenseUpdateManyWithWhereWithoutWordInput = {
    where: WordSenseScalarWhereInput
    data: XOR<WordSenseUpdateManyMutationInput, WordSenseUncheckedUpdateManyWithoutWordInput>
  }

  export type WordFormUpsertWithoutWordInput = {
    update: XOR<WordFormUpdateWithoutWordInput, WordFormUncheckedUpdateWithoutWordInput>
    create: XOR<WordFormCreateWithoutWordInput, WordFormUncheckedCreateWithoutWordInput>
    where?: WordFormWhereInput
  }

  export type WordFormUpdateToOneWithWhereWithoutWordInput = {
    where?: WordFormWhereInput
    data: XOR<WordFormUpdateWithoutWordInput, WordFormUncheckedUpdateWithoutWordInput>
  }

  export type WordFormUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutFormsNestedInput
  }

  export type WordFormUncheckedUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUpsertWithWhereUniqueWithoutWordInput = {
    where: WordExamTagWhereUniqueInput
    update: XOR<WordExamTagUpdateWithoutWordInput, WordExamTagUncheckedUpdateWithoutWordInput>
    create: XOR<WordExamTagCreateWithoutWordInput, WordExamTagUncheckedCreateWithoutWordInput>
  }

  export type WordExamTagUpdateWithWhereUniqueWithoutWordInput = {
    where: WordExamTagWhereUniqueInput
    data: XOR<WordExamTagUpdateWithoutWordInput, WordExamTagUncheckedUpdateWithoutWordInput>
  }

  export type WordExamTagUpdateManyWithWhereWithoutWordInput = {
    where: WordExamTagScalarWhereInput
    data: XOR<WordExamTagUpdateManyMutationInput, WordExamTagUncheckedUpdateManyWithoutWordInput>
  }

  export type WordSceneRelationUpsertWithWhereUniqueWithoutWordInput = {
    where: WordSceneRelationWhereUniqueInput
    update: XOR<WordSceneRelationUpdateWithoutWordInput, WordSceneRelationUncheckedUpdateWithoutWordInput>
    create: XOR<WordSceneRelationCreateWithoutWordInput, WordSceneRelationUncheckedCreateWithoutWordInput>
  }

  export type WordSceneRelationUpdateWithWhereUniqueWithoutWordInput = {
    where: WordSceneRelationWhereUniqueInput
    data: XOR<WordSceneRelationUpdateWithoutWordInput, WordSceneRelationUncheckedUpdateWithoutWordInput>
  }

  export type WordSceneRelationUpdateManyWithWhereWithoutWordInput = {
    where: WordSceneRelationScalarWhereInput
    data: XOR<WordSceneRelationUpdateManyMutationInput, WordSceneRelationUncheckedUpdateManyWithoutWordInput>
  }

  export type WordSceneRelationScalarWhereInput = {
    AND?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
    OR?: WordSceneRelationScalarWhereInput[]
    NOT?: WordSceneRelationScalarWhereInput | WordSceneRelationScalarWhereInput[]
    id?: StringFilter<"WordSceneRelation"> | string
    wordId?: StringFilter<"WordSceneRelation"> | string
    senseId?: StringNullableFilter<"WordSceneRelation"> | string | null
    sceneId?: StringFilter<"WordSceneRelation"> | string
    relevance?: IntFilter<"WordSceneRelation"> | number
    visualScore?: IntFilter<"WordSceneRelation"> | number
    drawable?: StringNullableFilter<"WordSceneRelation"> | string | null
    weight?: FloatFilter<"WordSceneRelation"> | number
    curatedNote?: StringNullableFilter<"WordSceneRelation"> | string | null
    curatedGlossZh?: StringNullableFilter<"WordSceneRelation"> | string | null
    glossSource?: StringNullableFilter<"WordSceneRelation"> | string | null
    glossReviewStatus?: StringFilter<"WordSceneRelation"> | string
    createdAt?: DateTimeFilter<"WordSceneRelation"> | Date | string
  }

  export type LearningRecordUpsertWithWhereUniqueWithoutWordInput = {
    where: LearningRecordWhereUniqueInput
    update: XOR<LearningRecordUpdateWithoutWordInput, LearningRecordUncheckedUpdateWithoutWordInput>
    create: XOR<LearningRecordCreateWithoutWordInput, LearningRecordUncheckedCreateWithoutWordInput>
  }

  export type LearningRecordUpdateWithWhereUniqueWithoutWordInput = {
    where: LearningRecordWhereUniqueInput
    data: XOR<LearningRecordUpdateWithoutWordInput, LearningRecordUncheckedUpdateWithoutWordInput>
  }

  export type LearningRecordUpdateManyWithWhereWithoutWordInput = {
    where: LearningRecordScalarWhereInput
    data: XOR<LearningRecordUpdateManyMutationInput, LearningRecordUncheckedUpdateManyWithoutWordInput>
  }

  export type LearningRecordScalarWhereInput = {
    AND?: LearningRecordScalarWhereInput | LearningRecordScalarWhereInput[]
    OR?: LearningRecordScalarWhereInput[]
    NOT?: LearningRecordScalarWhereInput | LearningRecordScalarWhereInput[]
    id?: StringFilter<"LearningRecord"> | string
    userKey?: StringFilter<"LearningRecord"> | string
    wordId?: StringFilter<"LearningRecord"> | string
    senseKey?: StringFilter<"LearningRecord"> | string
    senseId?: StringNullableFilter<"LearningRecord"> | string | null
    stage?: IntFilter<"LearningRecord"> | number
    status?: StringFilter<"LearningRecord"> | string
    reviews?: IntFilter<"LearningRecord"> | number
    lastRatedAt?: DateTimeNullableFilter<"LearningRecord"> | Date | string | null
    dueAt?: DateTimeNullableFilter<"LearningRecord"> | Date | string | null
    createdAt?: DateTimeFilter<"LearningRecord"> | Date | string
    updatedAt?: DateTimeFilter<"LearningRecord"> | Date | string
  }

  export type WordCreateWithoutSensesInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    source: DataSourceCreateNestedOneWithoutWordsInput
    form?: WordFormCreateNestedOneWithoutWordInput
    examTags?: WordExamTagCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutWordInput
    records?: LearningRecordCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateWithoutSensesInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    form?: WordFormUncheckedCreateNestedOneWithoutWordInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutWordInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordCreateOrConnectWithoutSensesInput = {
    where: WordWhereUniqueInput
    create: XOR<WordCreateWithoutSensesInput, WordUncheckedCreateWithoutSensesInput>
  }

  export type DataSourceCreateWithoutSensesInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordCreateNestedManyWithoutSourceInput
    forms?: WordFormCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUncheckedCreateWithoutSensesInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordUncheckedCreateNestedManyWithoutSourceInput
    forms?: WordFormUncheckedCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryUncheckedCreateNestedManyWithoutSourceInput
  }

  export type DataSourceCreateOrConnectWithoutSensesInput = {
    where: DataSourceWhereUniqueInput
    create: XOR<DataSourceCreateWithoutSensesInput, DataSourceUncheckedCreateWithoutSensesInput>
  }

  export type WordSceneRelationCreateWithoutSenseInput = {
    id?: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSceneLinksInput
    scene: SceneCategoryCreateNestedOneWithoutWordsInput
  }

  export type WordSceneRelationUncheckedCreateWithoutSenseInput = {
    id?: string
    wordId: string
    sceneId: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type WordSceneRelationCreateOrConnectWithoutSenseInput = {
    where: WordSceneRelationWhereUniqueInput
    create: XOR<WordSceneRelationCreateWithoutSenseInput, WordSceneRelationUncheckedCreateWithoutSenseInput>
  }

  export type WordSceneRelationCreateManySenseInputEnvelope = {
    data: WordSceneRelationCreateManySenseInput | WordSceneRelationCreateManySenseInput[]
  }

  export type LearningRecordCreateWithoutSenseInput = {
    id?: string
    userKey: string
    senseKey?: string
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    word: WordCreateNestedOneWithoutRecordsInput
  }

  export type LearningRecordUncheckedCreateWithoutSenseInput = {
    id?: string
    userKey: string
    wordId: string
    senseKey?: string
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LearningRecordCreateOrConnectWithoutSenseInput = {
    where: LearningRecordWhereUniqueInput
    create: XOR<LearningRecordCreateWithoutSenseInput, LearningRecordUncheckedCreateWithoutSenseInput>
  }

  export type LearningRecordCreateManySenseInputEnvelope = {
    data: LearningRecordCreateManySenseInput | LearningRecordCreateManySenseInput[]
  }

  export type WordUpsertWithoutSensesInput = {
    update: XOR<WordUpdateWithoutSensesInput, WordUncheckedUpdateWithoutSensesInput>
    create: XOR<WordCreateWithoutSensesInput, WordUncheckedCreateWithoutSensesInput>
    where?: WordWhereInput
  }

  export type WordUpdateToOneWithWhereWithoutSensesInput = {
    where?: WordWhereInput
    data: XOR<WordUpdateWithoutSensesInput, WordUncheckedUpdateWithoutSensesInput>
  }

  export type WordUpdateWithoutSensesInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutWordsNestedInput
    form?: WordFormUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutWordNestedInput
    records?: LearningRecordUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateWithoutSensesInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    form?: WordFormUncheckedUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutWordNestedInput
  }

  export type DataSourceUpsertWithoutSensesInput = {
    update: XOR<DataSourceUpdateWithoutSensesInput, DataSourceUncheckedUpdateWithoutSensesInput>
    create: XOR<DataSourceCreateWithoutSensesInput, DataSourceUncheckedCreateWithoutSensesInput>
    where?: DataSourceWhereInput
  }

  export type DataSourceUpdateToOneWithWhereWithoutSensesInput = {
    where?: DataSourceWhereInput
    data: XOR<DataSourceUpdateWithoutSensesInput, DataSourceUncheckedUpdateWithoutSensesInput>
  }

  export type DataSourceUpdateWithoutSensesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUpdateManyWithoutSourceNestedInput
    forms?: WordFormUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceUncheckedUpdateWithoutSensesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUncheckedUpdateManyWithoutSourceNestedInput
    forms?: WordFormUncheckedUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type WordSceneRelationUpsertWithWhereUniqueWithoutSenseInput = {
    where: WordSceneRelationWhereUniqueInput
    update: XOR<WordSceneRelationUpdateWithoutSenseInput, WordSceneRelationUncheckedUpdateWithoutSenseInput>
    create: XOR<WordSceneRelationCreateWithoutSenseInput, WordSceneRelationUncheckedCreateWithoutSenseInput>
  }

  export type WordSceneRelationUpdateWithWhereUniqueWithoutSenseInput = {
    where: WordSceneRelationWhereUniqueInput
    data: XOR<WordSceneRelationUpdateWithoutSenseInput, WordSceneRelationUncheckedUpdateWithoutSenseInput>
  }

  export type WordSceneRelationUpdateManyWithWhereWithoutSenseInput = {
    where: WordSceneRelationScalarWhereInput
    data: XOR<WordSceneRelationUpdateManyMutationInput, WordSceneRelationUncheckedUpdateManyWithoutSenseInput>
  }

  export type LearningRecordUpsertWithWhereUniqueWithoutSenseInput = {
    where: LearningRecordWhereUniqueInput
    update: XOR<LearningRecordUpdateWithoutSenseInput, LearningRecordUncheckedUpdateWithoutSenseInput>
    create: XOR<LearningRecordCreateWithoutSenseInput, LearningRecordUncheckedCreateWithoutSenseInput>
  }

  export type LearningRecordUpdateWithWhereUniqueWithoutSenseInput = {
    where: LearningRecordWhereUniqueInput
    data: XOR<LearningRecordUpdateWithoutSenseInput, LearningRecordUncheckedUpdateWithoutSenseInput>
  }

  export type LearningRecordUpdateManyWithWhereWithoutSenseInput = {
    where: LearningRecordScalarWhereInput
    data: XOR<LearningRecordUpdateManyMutationInput, LearningRecordUncheckedUpdateManyWithoutSenseInput>
  }

  export type WordCreateWithoutFormInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    source: DataSourceCreateNestedOneWithoutWordsInput
    senses?: WordSenseCreateNestedManyWithoutWordInput
    examTags?: WordExamTagCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutWordInput
    records?: LearningRecordCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateWithoutFormInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseUncheckedCreateNestedManyWithoutWordInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutWordInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordCreateOrConnectWithoutFormInput = {
    where: WordWhereUniqueInput
    create: XOR<WordCreateWithoutFormInput, WordUncheckedCreateWithoutFormInput>
  }

  export type DataSourceCreateWithoutFormsInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordCreateNestedManyWithoutSourceInput
    senses?: WordSenseCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUncheckedCreateWithoutFormsInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordUncheckedCreateNestedManyWithoutSourceInput
    senses?: WordSenseUncheckedCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryUncheckedCreateNestedManyWithoutSourceInput
  }

  export type DataSourceCreateOrConnectWithoutFormsInput = {
    where: DataSourceWhereUniqueInput
    create: XOR<DataSourceCreateWithoutFormsInput, DataSourceUncheckedCreateWithoutFormsInput>
  }

  export type WordUpsertWithoutFormInput = {
    update: XOR<WordUpdateWithoutFormInput, WordUncheckedUpdateWithoutFormInput>
    create: XOR<WordCreateWithoutFormInput, WordUncheckedCreateWithoutFormInput>
    where?: WordWhereInput
  }

  export type WordUpdateToOneWithWhereWithoutFormInput = {
    where?: WordWhereInput
    data: XOR<WordUpdateWithoutFormInput, WordUncheckedUpdateWithoutFormInput>
  }

  export type WordUpdateWithoutFormInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutWordsNestedInput
    senses?: WordSenseUpdateManyWithoutWordNestedInput
    examTags?: WordExamTagUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutWordNestedInput
    records?: LearningRecordUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateWithoutFormInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUncheckedUpdateManyWithoutWordNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutWordNestedInput
  }

  export type DataSourceUpsertWithoutFormsInput = {
    update: XOR<DataSourceUpdateWithoutFormsInput, DataSourceUncheckedUpdateWithoutFormsInput>
    create: XOR<DataSourceCreateWithoutFormsInput, DataSourceUncheckedCreateWithoutFormsInput>
    where?: DataSourceWhereInput
  }

  export type DataSourceUpdateToOneWithWhereWithoutFormsInput = {
    where?: DataSourceWhereInput
    data: XOR<DataSourceUpdateWithoutFormsInput, DataSourceUncheckedUpdateWithoutFormsInput>
  }

  export type DataSourceUpdateWithoutFormsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceUncheckedUpdateWithoutFormsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUncheckedUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUncheckedUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type WordExamTagCreateWithoutExamInput = {
    id?: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutExamTagsInput
    source: DataSourceCreateNestedOneWithoutExamTagsInput
  }

  export type WordExamTagUncheckedCreateWithoutExamInput = {
    id?: string
    wordId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordExamTagCreateOrConnectWithoutExamInput = {
    where: WordExamTagWhereUniqueInput
    create: XOR<WordExamTagCreateWithoutExamInput, WordExamTagUncheckedCreateWithoutExamInput>
  }

  export type WordExamTagCreateManyExamInputEnvelope = {
    data: WordExamTagCreateManyExamInput | WordExamTagCreateManyExamInput[]
  }

  export type WordExamTagUpsertWithWhereUniqueWithoutExamInput = {
    where: WordExamTagWhereUniqueInput
    update: XOR<WordExamTagUpdateWithoutExamInput, WordExamTagUncheckedUpdateWithoutExamInput>
    create: XOR<WordExamTagCreateWithoutExamInput, WordExamTagUncheckedCreateWithoutExamInput>
  }

  export type WordExamTagUpdateWithWhereUniqueWithoutExamInput = {
    where: WordExamTagWhereUniqueInput
    data: XOR<WordExamTagUpdateWithoutExamInput, WordExamTagUncheckedUpdateWithoutExamInput>
  }

  export type WordExamTagUpdateManyWithWhereWithoutExamInput = {
    where: WordExamTagScalarWhereInput
    data: XOR<WordExamTagUpdateManyMutationInput, WordExamTagUncheckedUpdateManyWithoutExamInput>
  }

  export type WordCreateWithoutExamTagsInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    source: DataSourceCreateNestedOneWithoutWordsInput
    senses?: WordSenseCreateNestedManyWithoutWordInput
    form?: WordFormCreateNestedOneWithoutWordInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutWordInput
    records?: LearningRecordCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateWithoutExamTagsInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseUncheckedCreateNestedManyWithoutWordInput
    form?: WordFormUncheckedCreateNestedOneWithoutWordInput
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutWordInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordCreateOrConnectWithoutExamTagsInput = {
    where: WordWhereUniqueInput
    create: XOR<WordCreateWithoutExamTagsInput, WordUncheckedCreateWithoutExamTagsInput>
  }

  export type ExamCategoryCreateWithoutTagsInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    level: number
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: string | null
  }

  export type ExamCategoryUncheckedCreateWithoutTagsInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    level: number
    hasVerifiedList?: boolean
    hasRealFrequency?: boolean
    note?: string | null
  }

  export type ExamCategoryCreateOrConnectWithoutTagsInput = {
    where: ExamCategoryWhereUniqueInput
    create: XOR<ExamCategoryCreateWithoutTagsInput, ExamCategoryUncheckedCreateWithoutTagsInput>
  }

  export type DataSourceCreateWithoutExamTagsInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordCreateNestedManyWithoutSourceInput
    senses?: WordSenseCreateNestedManyWithoutSourceInput
    forms?: WordFormCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUncheckedCreateWithoutExamTagsInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordUncheckedCreateNestedManyWithoutSourceInput
    senses?: WordSenseUncheckedCreateNestedManyWithoutSourceInput
    forms?: WordFormUncheckedCreateNestedManyWithoutSourceInput
    sceneNotes?: SceneCategoryUncheckedCreateNestedManyWithoutSourceInput
  }

  export type DataSourceCreateOrConnectWithoutExamTagsInput = {
    where: DataSourceWhereUniqueInput
    create: XOR<DataSourceCreateWithoutExamTagsInput, DataSourceUncheckedCreateWithoutExamTagsInput>
  }

  export type WordUpsertWithoutExamTagsInput = {
    update: XOR<WordUpdateWithoutExamTagsInput, WordUncheckedUpdateWithoutExamTagsInput>
    create: XOR<WordCreateWithoutExamTagsInput, WordUncheckedCreateWithoutExamTagsInput>
    where?: WordWhereInput
  }

  export type WordUpdateToOneWithWhereWithoutExamTagsInput = {
    where?: WordWhereInput
    data: XOR<WordUpdateWithoutExamTagsInput, WordUncheckedUpdateWithoutExamTagsInput>
  }

  export type WordUpdateWithoutExamTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutWordsNestedInput
    senses?: WordSenseUpdateManyWithoutWordNestedInput
    form?: WordFormUpdateOneWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutWordNestedInput
    records?: LearningRecordUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateWithoutExamTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUncheckedUpdateManyWithoutWordNestedInput
    form?: WordFormUncheckedUpdateOneWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutWordNestedInput
  }

  export type ExamCategoryUpsertWithoutTagsInput = {
    update: XOR<ExamCategoryUpdateWithoutTagsInput, ExamCategoryUncheckedUpdateWithoutTagsInput>
    create: XOR<ExamCategoryCreateWithoutTagsInput, ExamCategoryUncheckedCreateWithoutTagsInput>
    where?: ExamCategoryWhereInput
  }

  export type ExamCategoryUpdateToOneWithWhereWithoutTagsInput = {
    where?: ExamCategoryWhereInput
    data: XOR<ExamCategoryUpdateWithoutTagsInput, ExamCategoryUncheckedUpdateWithoutTagsInput>
  }

  export type ExamCategoryUpdateWithoutTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hasVerifiedList?: BoolFieldUpdateOperationsInput | boolean
    hasRealFrequency?: BoolFieldUpdateOperationsInput | boolean
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExamCategoryUncheckedUpdateWithoutTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hasVerifiedList?: BoolFieldUpdateOperationsInput | boolean
    hasRealFrequency?: BoolFieldUpdateOperationsInput | boolean
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DataSourceUpsertWithoutExamTagsInput = {
    update: XOR<DataSourceUpdateWithoutExamTagsInput, DataSourceUncheckedUpdateWithoutExamTagsInput>
    create: XOR<DataSourceCreateWithoutExamTagsInput, DataSourceUncheckedCreateWithoutExamTagsInput>
    where?: DataSourceWhereInput
  }

  export type DataSourceUpdateToOneWithWhereWithoutExamTagsInput = {
    where?: DataSourceWhereInput
    data: XOR<DataSourceUpdateWithoutExamTagsInput, DataSourceUncheckedUpdateWithoutExamTagsInput>
  }

  export type DataSourceUpdateWithoutExamTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUpdateManyWithoutSourceNestedInput
    forms?: WordFormUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceUncheckedUpdateWithoutExamTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUncheckedUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUncheckedUpdateManyWithoutSourceNestedInput
    forms?: WordFormUncheckedUpdateManyWithoutSourceNestedInput
    sceneNotes?: SceneCategoryUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceCreateWithoutSceneNotesInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordCreateNestedManyWithoutSourceInput
    senses?: WordSenseCreateNestedManyWithoutSourceInput
    forms?: WordFormCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagCreateNestedManyWithoutSourceInput
  }

  export type DataSourceUncheckedCreateWithoutSceneNotesInput = {
    id: string
    name: string
    repoUrl: string
    version: string
    license: string
    licenseUrl?: string | null
    originalAuthor: string
    dataOrigin: string
    commercialStatus: string
    attribution: string
    fieldsUsed: string
    importedAt?: Date | string
    notes?: string | null
    words?: WordUncheckedCreateNestedManyWithoutSourceInput
    senses?: WordSenseUncheckedCreateNestedManyWithoutSourceInput
    forms?: WordFormUncheckedCreateNestedManyWithoutSourceInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutSourceInput
  }

  export type DataSourceCreateOrConnectWithoutSceneNotesInput = {
    where: DataSourceWhereUniqueInput
    create: XOR<DataSourceCreateWithoutSceneNotesInput, DataSourceUncheckedCreateWithoutSceneNotesInput>
  }

  export type WordSceneRelationCreateWithoutSceneInput = {
    id?: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSceneLinksInput
    sense?: WordSenseCreateNestedOneWithoutSceneLinksInput
  }

  export type WordSceneRelationUncheckedCreateWithoutSceneInput = {
    id?: string
    wordId: string
    senseId?: string | null
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type WordSceneRelationCreateOrConnectWithoutSceneInput = {
    where: WordSceneRelationWhereUniqueInput
    create: XOR<WordSceneRelationCreateWithoutSceneInput, WordSceneRelationUncheckedCreateWithoutSceneInput>
  }

  export type WordSceneRelationCreateManySceneInputEnvelope = {
    data: WordSceneRelationCreateManySceneInput | WordSceneRelationCreateManySceneInput[]
  }

  export type RecommendationLogCreateWithoutSceneInput = {
    id?: string
    userKey: string
    examSlugs: string
    wordIds: string
    createdAt?: Date | string
  }

  export type RecommendationLogUncheckedCreateWithoutSceneInput = {
    id?: string
    userKey: string
    examSlugs: string
    wordIds: string
    createdAt?: Date | string
  }

  export type RecommendationLogCreateOrConnectWithoutSceneInput = {
    where: RecommendationLogWhereUniqueInput
    create: XOR<RecommendationLogCreateWithoutSceneInput, RecommendationLogUncheckedCreateWithoutSceneInput>
  }

  export type RecommendationLogCreateManySceneInputEnvelope = {
    data: RecommendationLogCreateManySceneInput | RecommendationLogCreateManySceneInput[]
  }

  export type DataSourceUpsertWithoutSceneNotesInput = {
    update: XOR<DataSourceUpdateWithoutSceneNotesInput, DataSourceUncheckedUpdateWithoutSceneNotesInput>
    create: XOR<DataSourceCreateWithoutSceneNotesInput, DataSourceUncheckedCreateWithoutSceneNotesInput>
    where?: DataSourceWhereInput
  }

  export type DataSourceUpdateToOneWithWhereWithoutSceneNotesInput = {
    where?: DataSourceWhereInput
    data: XOR<DataSourceUpdateWithoutSceneNotesInput, DataSourceUncheckedUpdateWithoutSceneNotesInput>
  }

  export type DataSourceUpdateWithoutSceneNotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUpdateManyWithoutSourceNestedInput
    forms?: WordFormUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUpdateManyWithoutSourceNestedInput
  }

  export type DataSourceUncheckedUpdateWithoutSceneNotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repoUrl?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    license?: StringFieldUpdateOperationsInput | string
    licenseUrl?: NullableStringFieldUpdateOperationsInput | string | null
    originalAuthor?: StringFieldUpdateOperationsInput | string
    dataOrigin?: StringFieldUpdateOperationsInput | string
    commercialStatus?: StringFieldUpdateOperationsInput | string
    attribution?: StringFieldUpdateOperationsInput | string
    fieldsUsed?: StringFieldUpdateOperationsInput | string
    importedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    words?: WordUncheckedUpdateManyWithoutSourceNestedInput
    senses?: WordSenseUncheckedUpdateManyWithoutSourceNestedInput
    forms?: WordFormUncheckedUpdateManyWithoutSourceNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type WordSceneRelationUpsertWithWhereUniqueWithoutSceneInput = {
    where: WordSceneRelationWhereUniqueInput
    update: XOR<WordSceneRelationUpdateWithoutSceneInput, WordSceneRelationUncheckedUpdateWithoutSceneInput>
    create: XOR<WordSceneRelationCreateWithoutSceneInput, WordSceneRelationUncheckedCreateWithoutSceneInput>
  }

  export type WordSceneRelationUpdateWithWhereUniqueWithoutSceneInput = {
    where: WordSceneRelationWhereUniqueInput
    data: XOR<WordSceneRelationUpdateWithoutSceneInput, WordSceneRelationUncheckedUpdateWithoutSceneInput>
  }

  export type WordSceneRelationUpdateManyWithWhereWithoutSceneInput = {
    where: WordSceneRelationScalarWhereInput
    data: XOR<WordSceneRelationUpdateManyMutationInput, WordSceneRelationUncheckedUpdateManyWithoutSceneInput>
  }

  export type RecommendationLogUpsertWithWhereUniqueWithoutSceneInput = {
    where: RecommendationLogWhereUniqueInput
    update: XOR<RecommendationLogUpdateWithoutSceneInput, RecommendationLogUncheckedUpdateWithoutSceneInput>
    create: XOR<RecommendationLogCreateWithoutSceneInput, RecommendationLogUncheckedCreateWithoutSceneInput>
  }

  export type RecommendationLogUpdateWithWhereUniqueWithoutSceneInput = {
    where: RecommendationLogWhereUniqueInput
    data: XOR<RecommendationLogUpdateWithoutSceneInput, RecommendationLogUncheckedUpdateWithoutSceneInput>
  }

  export type RecommendationLogUpdateManyWithWhereWithoutSceneInput = {
    where: RecommendationLogScalarWhereInput
    data: XOR<RecommendationLogUpdateManyMutationInput, RecommendationLogUncheckedUpdateManyWithoutSceneInput>
  }

  export type RecommendationLogScalarWhereInput = {
    AND?: RecommendationLogScalarWhereInput | RecommendationLogScalarWhereInput[]
    OR?: RecommendationLogScalarWhereInput[]
    NOT?: RecommendationLogScalarWhereInput | RecommendationLogScalarWhereInput[]
    id?: StringFilter<"RecommendationLog"> | string
    userKey?: StringFilter<"RecommendationLog"> | string
    sceneId?: StringFilter<"RecommendationLog"> | string
    examSlugs?: StringFilter<"RecommendationLog"> | string
    wordIds?: StringFilter<"RecommendationLog"> | string
    createdAt?: DateTimeFilter<"RecommendationLog"> | Date | string
  }

  export type WordCreateWithoutSceneLinksInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    source: DataSourceCreateNestedOneWithoutWordsInput
    senses?: WordSenseCreateNestedManyWithoutWordInput
    form?: WordFormCreateNestedOneWithoutWordInput
    examTags?: WordExamTagCreateNestedManyWithoutWordInput
    records?: LearningRecordCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateWithoutSceneLinksInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseUncheckedCreateNestedManyWithoutWordInput
    form?: WordFormUncheckedCreateNestedOneWithoutWordInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutWordInput
    records?: LearningRecordUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordCreateOrConnectWithoutSceneLinksInput = {
    where: WordWhereUniqueInput
    create: XOR<WordCreateWithoutSceneLinksInput, WordUncheckedCreateWithoutSceneLinksInput>
  }

  export type WordSenseCreateWithoutSceneLinksInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSensesInput
    source: DataSourceCreateNestedOneWithoutSensesInput
    records?: LearningRecordCreateNestedManyWithoutSenseInput
  }

  export type WordSenseUncheckedCreateWithoutSceneLinksInput = {
    id?: string
    wordId: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    sourceId: string
    createdAt?: Date | string
    records?: LearningRecordUncheckedCreateNestedManyWithoutSenseInput
  }

  export type WordSenseCreateOrConnectWithoutSceneLinksInput = {
    where: WordSenseWhereUniqueInput
    create: XOR<WordSenseCreateWithoutSceneLinksInput, WordSenseUncheckedCreateWithoutSceneLinksInput>
  }

  export type SceneCategoryCreateWithoutWordsInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    createdAt?: Date | string
    source?: DataSourceCreateNestedOneWithoutSceneNotesInput
    logs?: RecommendationLogCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryUncheckedCreateWithoutWordsInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    sourceId?: string | null
    createdAt?: Date | string
    logs?: RecommendationLogUncheckedCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryCreateOrConnectWithoutWordsInput = {
    where: SceneCategoryWhereUniqueInput
    create: XOR<SceneCategoryCreateWithoutWordsInput, SceneCategoryUncheckedCreateWithoutWordsInput>
  }

  export type WordUpsertWithoutSceneLinksInput = {
    update: XOR<WordUpdateWithoutSceneLinksInput, WordUncheckedUpdateWithoutSceneLinksInput>
    create: XOR<WordCreateWithoutSceneLinksInput, WordUncheckedCreateWithoutSceneLinksInput>
    where?: WordWhereInput
  }

  export type WordUpdateToOneWithWhereWithoutSceneLinksInput = {
    where?: WordWhereInput
    data: XOR<WordUpdateWithoutSceneLinksInput, WordUncheckedUpdateWithoutSceneLinksInput>
  }

  export type WordUpdateWithoutSceneLinksInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutWordsNestedInput
    senses?: WordSenseUpdateManyWithoutWordNestedInput
    form?: WordFormUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUpdateManyWithoutWordNestedInput
    records?: LearningRecordUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateWithoutSceneLinksInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUncheckedUpdateManyWithoutWordNestedInput
    form?: WordFormUncheckedUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutWordNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutWordNestedInput
  }

  export type WordSenseUpsertWithoutSceneLinksInput = {
    update: XOR<WordSenseUpdateWithoutSceneLinksInput, WordSenseUncheckedUpdateWithoutSceneLinksInput>
    create: XOR<WordSenseCreateWithoutSceneLinksInput, WordSenseUncheckedCreateWithoutSceneLinksInput>
    where?: WordSenseWhereInput
  }

  export type WordSenseUpdateToOneWithWhereWithoutSceneLinksInput = {
    where?: WordSenseWhereInput
    data: XOR<WordSenseUpdateWithoutSceneLinksInput, WordSenseUncheckedUpdateWithoutSceneLinksInput>
  }

  export type WordSenseUpdateWithoutSceneLinksInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSensesNestedInput
    source?: DataSourceUpdateOneRequiredWithoutSensesNestedInput
    records?: LearningRecordUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateWithoutSceneLinksInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    records?: LearningRecordUncheckedUpdateManyWithoutSenseNestedInput
  }

  export type SceneCategoryUpsertWithoutWordsInput = {
    update: XOR<SceneCategoryUpdateWithoutWordsInput, SceneCategoryUncheckedUpdateWithoutWordsInput>
    create: XOR<SceneCategoryCreateWithoutWordsInput, SceneCategoryUncheckedCreateWithoutWordsInput>
    where?: SceneCategoryWhereInput
  }

  export type SceneCategoryUpdateToOneWithWhereWithoutWordsInput = {
    where?: SceneCategoryWhereInput
    data: XOR<SceneCategoryUpdateWithoutWordsInput, SceneCategoryUncheckedUpdateWithoutWordsInput>
  }

  export type SceneCategoryUpdateWithoutWordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneWithoutSceneNotesNestedInput
    logs?: RecommendationLogUpdateManyWithoutSceneNestedInput
  }

  export type SceneCategoryUncheckedUpdateWithoutWordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: RecommendationLogUncheckedUpdateManyWithoutSceneNestedInput
  }

  export type WordCreateWithoutRecordsInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    source: DataSourceCreateNestedOneWithoutWordsInput
    senses?: WordSenseCreateNestedManyWithoutWordInput
    form?: WordFormCreateNestedOneWithoutWordInput
    examTags?: WordExamTagCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutWordInput
  }

  export type WordUncheckedCreateWithoutRecordsInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    sourceId: string
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    senses?: WordSenseUncheckedCreateNestedManyWithoutWordInput
    form?: WordFormUncheckedCreateNestedOneWithoutWordInput
    examTags?: WordExamTagUncheckedCreateNestedManyWithoutWordInput
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutWordInput
  }

  export type WordCreateOrConnectWithoutRecordsInput = {
    where: WordWhereUniqueInput
    create: XOR<WordCreateWithoutRecordsInput, WordUncheckedCreateWithoutRecordsInput>
  }

  export type WordSenseCreateWithoutRecordsInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
    word: WordCreateNestedOneWithoutSensesInput
    source: DataSourceCreateNestedOneWithoutSensesInput
    sceneLinks?: WordSceneRelationCreateNestedManyWithoutSenseInput
  }

  export type WordSenseUncheckedCreateWithoutRecordsInput = {
    id?: string
    wordId: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    sourceId: string
    createdAt?: Date | string
    sceneLinks?: WordSceneRelationUncheckedCreateNestedManyWithoutSenseInput
  }

  export type WordSenseCreateOrConnectWithoutRecordsInput = {
    where: WordSenseWhereUniqueInput
    create: XOR<WordSenseCreateWithoutRecordsInput, WordSenseUncheckedCreateWithoutRecordsInput>
  }

  export type WordUpsertWithoutRecordsInput = {
    update: XOR<WordUpdateWithoutRecordsInput, WordUncheckedUpdateWithoutRecordsInput>
    create: XOR<WordCreateWithoutRecordsInput, WordUncheckedCreateWithoutRecordsInput>
    where?: WordWhereInput
  }

  export type WordUpdateToOneWithWhereWithoutRecordsInput = {
    where?: WordWhereInput
    data: XOR<WordUpdateWithoutRecordsInput, WordUncheckedUpdateWithoutRecordsInput>
  }

  export type WordUpdateWithoutRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutWordsNestedInput
    senses?: WordSenseUpdateManyWithoutWordNestedInput
    form?: WordFormUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateWithoutRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUncheckedUpdateManyWithoutWordNestedInput
    form?: WordFormUncheckedUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput
  }

  export type WordSenseUpsertWithoutRecordsInput = {
    update: XOR<WordSenseUpdateWithoutRecordsInput, WordSenseUncheckedUpdateWithoutRecordsInput>
    create: XOR<WordSenseCreateWithoutRecordsInput, WordSenseUncheckedCreateWithoutRecordsInput>
    where?: WordSenseWhereInput
  }

  export type WordSenseUpdateToOneWithWhereWithoutRecordsInput = {
    where?: WordSenseWhereInput
    data: XOR<WordSenseUpdateWithoutRecordsInput, WordSenseUncheckedUpdateWithoutRecordsInput>
  }

  export type WordSenseUpdateWithoutRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSensesNestedInput
    source?: DataSourceUpdateOneRequiredWithoutSensesNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateWithoutRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutSenseNestedInput
  }

  export type SceneCategoryCreateWithoutLogsInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    createdAt?: Date | string
    source?: DataSourceCreateNestedOneWithoutSceneNotesInput
    words?: WordSceneRelationCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryUncheckedCreateWithoutLogsInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    sourceId?: string | null
    createdAt?: Date | string
    words?: WordSceneRelationUncheckedCreateNestedManyWithoutSceneInput
  }

  export type SceneCategoryCreateOrConnectWithoutLogsInput = {
    where: SceneCategoryWhereUniqueInput
    create: XOR<SceneCategoryCreateWithoutLogsInput, SceneCategoryUncheckedCreateWithoutLogsInput>
  }

  export type SceneCategoryUpsertWithoutLogsInput = {
    update: XOR<SceneCategoryUpdateWithoutLogsInput, SceneCategoryUncheckedUpdateWithoutLogsInput>
    create: XOR<SceneCategoryCreateWithoutLogsInput, SceneCategoryUncheckedCreateWithoutLogsInput>
    where?: SceneCategoryWhereInput
  }

  export type SceneCategoryUpdateToOneWithWhereWithoutLogsInput = {
    where?: SceneCategoryWhereInput
    data: XOR<SceneCategoryUpdateWithoutLogsInput, SceneCategoryUncheckedUpdateWithoutLogsInput>
  }

  export type SceneCategoryUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneWithoutSceneNotesNestedInput
    words?: WordSceneRelationUpdateManyWithoutSceneNestedInput
  }

  export type SceneCategoryUncheckedUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    words?: WordSceneRelationUncheckedUpdateManyWithoutSceneNestedInput
  }

  export type WordCreateManySourceInput = {
    id?: string
    word: string
    lemma: string
    phoneticUk?: string | null
    phoneticUs?: string | null
    frequency?: number | null
    frequencySource?: string | null
    difficulty?: number | null
    posList: string
    transRaw?: string | null
    defRaw?: string | null
    reviewStatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WordSenseCreateManySourceInput = {
    id?: string
    wordId: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    createdAt?: Date | string
  }

  export type WordFormCreateManySourceInput = {
    id?: string
    wordId: string
    past?: string | null
    pastParticiple?: string | null
    presentParticiple?: string | null
    thirdPerson?: string | null
    plural?: string | null
    comparative?: string | null
    superlative?: string | null
    other?: string | null
    createdAt?: Date | string
  }

  export type WordExamTagCreateManySourceInput = {
    id?: string
    wordId: string
    examId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    createdAt?: Date | string
  }

  export type SceneCategoryCreateManySourceInput = {
    id: string
    slug: string
    nameZh: string
    nameEn: string
    groupSlug: string
    groupNameZh: string
    keywords: string
    description: string
    sortOrder?: number
    createdAt?: Date | string
  }

  export type WordUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUpdateManyWithoutWordNestedInput
    form?: WordFormUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutWordNestedInput
    records?: LearningRecordUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senses?: WordSenseUncheckedUpdateManyWithoutWordNestedInput
    form?: WordFormUncheckedUpdateOneWithoutWordNestedInput
    examTags?: WordExamTagUncheckedUpdateManyWithoutWordNestedInput
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutWordNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutWordNestedInput
  }

  export type WordUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    word?: StringFieldUpdateOperationsInput | string
    lemma?: StringFieldUpdateOperationsInput | string
    phoneticUk?: NullableStringFieldUpdateOperationsInput | string | null
    phoneticUs?: NullableStringFieldUpdateOperationsInput | string | null
    frequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencySource?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: NullableIntFieldUpdateOperationsInput | number | null
    posList?: StringFieldUpdateOperationsInput | string
    transRaw?: NullableStringFieldUpdateOperationsInput | string | null
    defRaw?: NullableStringFieldUpdateOperationsInput | string | null
    reviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSenseUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSensesNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutSenseNestedInput
    records?: LearningRecordUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutSenseNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordFormUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutFormNestedInput
  }

  export type WordFormUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordFormUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    past?: NullableStringFieldUpdateOperationsInput | string | null
    pastParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    presentParticiple?: NullableStringFieldUpdateOperationsInput | string | null
    thirdPerson?: NullableStringFieldUpdateOperationsInput | string | null
    plural?: NullableStringFieldUpdateOperationsInput | string | null
    comparative?: NullableStringFieldUpdateOperationsInput | string | null
    superlative?: NullableStringFieldUpdateOperationsInput | string | null
    other?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutExamTagsNestedInput
    exam?: ExamCategoryUpdateOneRequiredWithoutTagsNestedInput
  }

  export type WordExamTagUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SceneCategoryUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    words?: WordSceneRelationUpdateManyWithoutSceneNestedInput
    logs?: RecommendationLogUpdateManyWithoutSceneNestedInput
  }

  export type SceneCategoryUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    words?: WordSceneRelationUncheckedUpdateManyWithoutSceneNestedInput
    logs?: RecommendationLogUncheckedUpdateManyWithoutSceneNestedInput
  }

  export type SceneCategoryUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    nameZh?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    groupSlug?: StringFieldUpdateOperationsInput | string
    groupNameZh?: StringFieldUpdateOperationsInput | string
    keywords?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSenseCreateManyWordInput = {
    id?: string
    pos: string
    definitionEn?: string | null
    glossZh?: string | null
    senseType?: string
    senseRank: number
    relations?: string | null
    synsetId?: string | null
    lexFile?: string | null
    examples?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordExamTagCreateManyWordInput = {
    id?: string
    examId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordSceneRelationCreateManyWordInput = {
    id?: string
    senseId?: string | null
    sceneId: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type LearningRecordCreateManyWordInput = {
    id?: string
    userKey: string
    senseKey?: string
    senseId?: string | null
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WordSenseUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: DataSourceUpdateOneRequiredWithoutSensesNestedInput
    sceneLinks?: WordSceneRelationUpdateManyWithoutSenseNestedInput
    records?: LearningRecordUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sceneLinks?: WordSceneRelationUncheckedUpdateManyWithoutSenseNestedInput
    records?: LearningRecordUncheckedUpdateManyWithoutSenseNestedInput
  }

  export type WordSenseUncheckedUpdateManyWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    pos?: StringFieldUpdateOperationsInput | string
    definitionEn?: NullableStringFieldUpdateOperationsInput | string | null
    glossZh?: NullableStringFieldUpdateOperationsInput | string | null
    senseType?: StringFieldUpdateOperationsInput | string
    senseRank?: IntFieldUpdateOperationsInput | number
    relations?: NullableStringFieldUpdateOperationsInput | string | null
    synsetId?: NullableStringFieldUpdateOperationsInput | string | null
    lexFile?: NullableStringFieldUpdateOperationsInput | string | null
    examples?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exam?: ExamCategoryUpdateOneRequiredWithoutTagsNestedInput
    source?: DataSourceUpdateOneRequiredWithoutExamTagsNestedInput
  }

  export type WordExamTagUncheckedUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUncheckedUpdateManyWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sense?: WordSenseUpdateOneWithoutSceneLinksNestedInput
    scene?: SceneCategoryUpdateOneRequiredWithoutWordsNestedInput
  }

  export type WordSceneRelationUncheckedUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    sceneId?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationUncheckedUpdateManyWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    sceneId?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sense?: WordSenseUpdateOneWithoutRecordsNestedInput
  }

  export type LearningRecordUncheckedUpdateWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordUncheckedUpdateManyWithoutWordInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationCreateManySenseInput = {
    id?: string
    wordId: string
    sceneId: string
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type LearningRecordCreateManySenseInput = {
    id?: string
    userKey: string
    wordId: string
    senseKey?: string
    stage?: number
    status?: string
    reviews?: number
    lastRatedAt?: Date | string | null
    dueAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WordSceneRelationUpdateWithoutSenseInput = {
    id?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSceneLinksNestedInput
    scene?: SceneCategoryUpdateOneRequiredWithoutWordsNestedInput
  }

  export type WordSceneRelationUncheckedUpdateWithoutSenseInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    sceneId?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationUncheckedUpdateManyWithoutSenseInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    sceneId?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordUpdateWithoutSenseInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutRecordsNestedInput
  }

  export type LearningRecordUncheckedUpdateWithoutSenseInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LearningRecordUncheckedUpdateManyWithoutSenseInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseKey?: StringFieldUpdateOperationsInput | string
    stage?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    reviews?: IntFieldUpdateOperationsInput | number
    lastRatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagCreateManyExamInput = {
    id?: string
    wordId: string
    tagSource: string
    verified?: boolean
    examFrequency?: number | null
    frequencyScope?: string | null
    sourceId: string
    createdAt?: Date | string
  }

  export type WordExamTagUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutExamTagsNestedInput
    source?: DataSourceUpdateOneRequiredWithoutExamTagsNestedInput
  }

  export type WordExamTagUncheckedUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordExamTagUncheckedUpdateManyWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    tagSource?: StringFieldUpdateOperationsInput | string
    verified?: BoolFieldUpdateOperationsInput | boolean
    examFrequency?: NullableIntFieldUpdateOperationsInput | number | null
    frequencyScope?: NullableStringFieldUpdateOperationsInput | string | null
    sourceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationCreateManySceneInput = {
    id?: string
    wordId: string
    senseId?: string | null
    relevance: number
    visualScore: number
    drawable?: string | null
    weight?: number
    curatedNote?: string | null
    curatedGlossZh?: string | null
    glossSource?: string | null
    glossReviewStatus?: string
    createdAt?: Date | string
  }

  export type RecommendationLogCreateManySceneInput = {
    id?: string
    userKey: string
    examSlugs: string
    wordIds: string
    createdAt?: Date | string
  }

  export type WordSceneRelationUpdateWithoutSceneInput = {
    id?: StringFieldUpdateOperationsInput | string
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    word?: WordUpdateOneRequiredWithoutSceneLinksNestedInput
    sense?: WordSenseUpdateOneWithoutSceneLinksNestedInput
  }

  export type WordSceneRelationUncheckedUpdateWithoutSceneInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WordSceneRelationUncheckedUpdateManyWithoutSceneInput = {
    id?: StringFieldUpdateOperationsInput | string
    wordId?: StringFieldUpdateOperationsInput | string
    senseId?: NullableStringFieldUpdateOperationsInput | string | null
    relevance?: IntFieldUpdateOperationsInput | number
    visualScore?: IntFieldUpdateOperationsInput | number
    drawable?: NullableStringFieldUpdateOperationsInput | string | null
    weight?: FloatFieldUpdateOperationsInput | number
    curatedNote?: NullableStringFieldUpdateOperationsInput | string | null
    curatedGlossZh?: NullableStringFieldUpdateOperationsInput | string | null
    glossSource?: NullableStringFieldUpdateOperationsInput | string | null
    glossReviewStatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecommendationLogUpdateWithoutSceneInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecommendationLogUncheckedUpdateWithoutSceneInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecommendationLogUncheckedUpdateManyWithoutSceneInput = {
    id?: StringFieldUpdateOperationsInput | string
    userKey?: StringFieldUpdateOperationsInput | string
    examSlugs?: StringFieldUpdateOperationsInput | string
    wordIds?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use DataSourceCountOutputTypeDefaultArgs instead
     */
    export type DataSourceCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DataSourceCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordCountOutputTypeDefaultArgs instead
     */
    export type WordCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordSenseCountOutputTypeDefaultArgs instead
     */
    export type WordSenseCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordSenseCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ExamCategoryCountOutputTypeDefaultArgs instead
     */
    export type ExamCategoryCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ExamCategoryCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SceneCategoryCountOutputTypeDefaultArgs instead
     */
    export type SceneCategoryCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SceneCategoryCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use DataSourceDefaultArgs instead
     */
    export type DataSourceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DataSourceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordDefaultArgs instead
     */
    export type WordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordSenseDefaultArgs instead
     */
    export type WordSenseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordSenseDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordFormDefaultArgs instead
     */
    export type WordFormArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordFormDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ExamCategoryDefaultArgs instead
     */
    export type ExamCategoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ExamCategoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordExamTagDefaultArgs instead
     */
    export type WordExamTagArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordExamTagDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SceneCategoryDefaultArgs instead
     */
    export type SceneCategoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SceneCategoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WordSceneRelationDefaultArgs instead
     */
    export type WordSceneRelationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WordSceneRelationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LearningRecordDefaultArgs instead
     */
    export type LearningRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LearningRecordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RecommendationLogDefaultArgs instead
     */
    export type RecommendationLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RecommendationLogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SceneImportReportDefaultArgs instead
     */
    export type SceneImportReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SceneImportReportDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}