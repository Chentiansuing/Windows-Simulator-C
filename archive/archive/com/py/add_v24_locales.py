# -*- coding: utf-8 -*-
"""v24.0 语言包：性能与体验优化（无新应用，专注流畅度与内存泄漏修复）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V24 = {
    "zh-CN": {
        "version_v24": "24.0",
        "wn24_title": "24.0 有什么新功能",
        "wn_desc24": "24.0 是一次纯粹的性能升级：修复窗口与定时器泄漏，大幅减少界面重绘，让模拟器长时间使用依然流畅。",
        "wn_v24": "性能改进",
        "wn24_leak": "内存泄漏修复",
        "wn24_leak_d": "关闭窗口时释放拖拽监听器与进程缓存，反复开关应用不再累积占用。",
        "wn24_timer": "定时器治理",
        "wn24_timer_d": "统一清理全局定时器句柄，重复开关功能不会再产生后台空转。",
        "wn24_render": "界面重绘优化",
        "wn24_render_d": "任务管理器、性能图表、日志与动画改为局部更新，滚动与打字更顺滑。",
        "welcome_body_v24": "安装已完成。24.0 全面优化性能与体验：更低的内存占用、更少的界面卡顿。"
    },
    "zh-TW": {
        "version_v24": "24.0",
        "wn24_title": "24.0 有什麼新功能",
        "wn_desc24": "24.0 是一次純粹的效能升級：修復視窗與計時器洩漏，大幅減少介面重繪，讓模擬器長時間使用依然流暢。",
        "wn_v24": "效能改進",
        "wn24_leak": "記憶體洩漏修復",
        "wn24_leak_d": "關閉視窗時釋放拖曳監聽器與處理序快取，反覆開關應用程式不再累積佔用。",
        "wn24_timer": "計時器治理",
        "wn24_timer_d": "統一清理全域計時器控制代碼，重複開關功能不會再產生背景空轉。",
        "wn24_render": "介面重繪優化",
        "wn24_render_d": "工作管理員、效能圖表、記錄與動畫改為區域更新，捲動與打字更順暢。",
        "welcome_body_v24": "安裝已完成。24.0 全面優化效能與體驗：更低的記憶體佔用、更少的介面延遲。"
    },
    "en-US": {
        "version_v24": "24.0",
        "wn24_title": "What's new in 24.0",
        "wn_desc24": "24.0 is a pure performance release: window and timer leaks are fixed and UI repaints are drastically reduced, so the simulator stays smooth even after long sessions.",
        "wn_v24": "Performance improvements",
        "wn24_leak": "Memory leak fixes",
        "wn24_leak_d": "Drag listeners and process caches are released when a window closes, so repeatedly opening apps no longer accumulates memory.",
        "wn24_timer": "Timer cleanup",
        "wn24_timer_d": "Global timer handles are cleared and reset in one place, so toggling features repeatedly no longer leaves background work running.",
        "wn24_render": "Smoother repaints",
        "wn24_render_d": "Task Manager, performance charts, logs and animations now update in place instead of rebuilding, making scrolling and typing smoother.",
        "welcome_body_v24": "Setup is complete. 24.0 brings a full performance and experience pass: lower memory use and less UI stutter."
    },
    "ja-JP": {
        "version_v24": "24.0",
        "wn24_title": "24.0 の新機能",
        "wn_desc24": "24.0 は純粋なパフォーマンス強化です。ウィンドウとタイマーのリークを修正し、画面の再描画を大幅に削減しました。長時間使用しても快適に動作します。",
        "wn_v24": "パフォーマンス改善",
        "wn24_leak": "メモリリークの修正",
        "wn24_leak_d": "ウィンドウを閉じる際にドラッグ リスナーとプロセス キャッシュを解放し、アプリの開閉を繰り返してもメモリが蓄積しません。",
        "wn24_timer": "タイマーの整理",
        "wn24_timer_d": "グローバル タイマー句柄を一括でクリアし、機能のオン/オフを繰り返してもバックグラウンド処理が残りません。",
        "wn24_render": "描画の最適化",
        "wn24_render_d": "タスク マネージャー、パフォーマンス グラフ、ログ、アニメーションを部分更新に変更し、スクロールと入力がより滑らかになりました。",
        "welcome_body_v24": "インストールが完了しました。24.0 はパフォーマンスと操作性を全面改善し、メモリ使用量と画面のカクつきを抑えました。"
    },
    "ko-KR": {
        "version_v24": "24.0",
        "wn24_title": "24.0의 새로운 기능",
        "wn_desc24": "24.0은 순수한 성능 개선 릴리스입니다. 창 및 타이머 누수를 수정하고 화면 다시 그리기를 대폭 줄여 장시간 사용해도 원활하게 동작합니다.",
        "wn_v24": "성능 개선",
        "wn24_leak": "메모리 누수 수정",
        "wn24_leak_d": "창을 닫을 때 드래그 리스너와 프로세스 캐시를 해제하므로 앱을 반복해서 열고 닫아도 메모리가 누적되지 않습니다.",
        "wn24_timer": "타이머 정리",
        "wn24_timer_d": "전역 타이머 핸들을 한 곳에서 정리하므로 기능을 반복해서 켜고 꺼도 백그라운드 작업이 남지 않습니다.",
        "wn24_render": "화면 그리기 최적화",
        "wn24_render_d": "작업 관리자, 성능 그래프, 로그, 애니메이션을 부분 업데이트로 변경하여 스크롤과 입력이 더 부드러워졌습니다.",
        "welcome_body_v24": "설치가 완료되었습니다. 24.0은 성능과 사용 경험을 전면 개선하여 메모리 사용량과 화면 끊김을 줄였습니다."
    }
}


def apply():
    for code, data in V24.items():
        path = os.path.join(BASE, code + '.json')
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
