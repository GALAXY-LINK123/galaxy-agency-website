"use client";

import Link from "next/link";
import { ChevronLeft, Heart, ExternalLink, AlertCircle, CheckCircle2, FileCheck } from "lucide-react";

export default function ElderlyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <div className="sticky top-0 z-10 bg-rose-500 text-white shadow-md">
        <div className="mx-auto max-w-md px-4 py-3 flex items-center">
          <Link href="/" className="mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 active:bg-white/30">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div>
            <h1 className="text-lg font-bold">高齢者サポート</h1>
            <p className="text-xs text-rose-200">80歳以上のご契約時の注意点</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-md px-4 py-6 space-y-5">
        {/* 概要 */}
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="h-5 w-5 text-rose-500" aria-hidden="true" />
            <h2 className="text-lg font-bold text-gray-900">ご契約時の概要</h2>
          </div>
          <p className="text-base text-gray-700 leading-relaxed">
            80歳以上の方がご契約を希望される場合、原則として<strong>第2親等以内のご親族様</strong>に電話でサービス内容の説明と契約への同意をいただいております。
          </p>
          <p className="text-base text-gray-700 leading-relaxed mt-3">
            ただし、親族確認が困難な場合や不要とお考えの場合は、ご自身の意思で親族確認を拒否することも可能です。
          </p>
        </div>

        {/* 契約手順 */}
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <h2 className="text-lg font-bold text-gray-900">契約手順</h2>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-sm font-bold text-blue-700 mb-2">STEP 1：オンライン登録時</p>
              <ul className="space-y-1 text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>親族確認の実施に「同意しない」にチェック</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>「親族確認は不要である」にチェックを入れて登録を進める</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-sm font-bold text-blue-700 mb-2">STEP 2：オンライン登録後</p>
              <ul className="space-y-1 text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>専用フォームから同意書を提出</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>同意書を持った契約者様の写真を撮影して提出</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>原則お申し込みから<strong>3日以内</strong>に提出</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 必要書類 */}
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <FileCheck className="h-5 w-5 text-green-600" aria-hidden="true" />
            <h2 className="text-lg font-bold text-gray-900">必要書類</h2>
          </div>
          <ul className="space-y-2 text-base text-gray-700">
            <li className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600 text-xs font-bold flex-shrink-0">1</span>
              本人確認書類
            </li>
            <li className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600 text-xs font-bold flex-shrink-0">2</span>
              同意書（ダウンロード可能）
            </li>
            <li className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600 text-xs font-bold flex-shrink-0">3</span>
              同意書を持った契約者の写真
            </li>
          </ul>
        </div>

        {/* 注意事項 */}
        <div className="rounded-2xl bg-amber-50 p-5 shadow-sm border border-amber-200">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-5 w-5 text-amber-600" aria-hidden="true" />
            <h2 className="text-lg font-bold text-amber-800">注意事項</h2>
          </div>
          <ul className="space-y-2 text-base text-amber-900">
            <li className="flex items-start gap-2">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠</span>
              記入漏れや不鮮明な写真は未提出扱い
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠</span>
              提出がない間は手続きが保留
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠</span>
              期限内に提出がない場合は申し込みキャンセル
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠</span>
              専用フォーム以外からの提出は確認が遅れる可能性あり
            </li>
          </ul>
        </div>

        {/* 詳しく見るボタン */}
        <a
          href="https://help.dmobile.jp/hc/ja/articles/37502533106201"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-2xl bg-rose-500 py-4 text-white font-bold text-base active:bg-rose-600 transition-colors shadow-md"
        >
          <ExternalLink className="h-5 w-5" aria-hidden="true" />
          📄 詳しく見る（元記事）
        </a>
      </div>
    </div>
  );
}
