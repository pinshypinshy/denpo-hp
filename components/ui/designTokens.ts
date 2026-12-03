/**
 * 複数のセクションで共有するクラス列。
 *
 * 色と影の定義は app/globals.css の `@theme` が唯一の出所。
 * このファイルには 16進カラーを書かないこと（@theme と二重管理になる）。
 * ここに置くのは「同じ組み合わせが複数箇所に現れるまとまり」だけで、
 * 余白やグリッドなど各所で変わる指定は呼び出し側に残す。
 *
 * 使い方:
 *   <article className={`${brandCard} p-7`}>
 */

/** セクションの余白 */
export const brandSection = "px-5 py-24 sm:px-8";

/** セクション内のコンテナ幅 */
export const brandContainer = "mx-auto max-w-7xl";

/** 一覧項目は控えめな罫線で区切る。 */
export const brandCard = "border-t border-line bg-white";
export const brandCardWarm = "border-t border-line bg-cream";

/** 詳細は影を使わず、背景の明暗でまとめる。 */
export const brandPanel = "bg-white";
export const brandPanelWarm = "bg-cream";

export const brandDarkSurface = "bg-brown-deep";
