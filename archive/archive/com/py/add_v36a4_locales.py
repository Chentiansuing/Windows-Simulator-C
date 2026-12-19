# -*- coding: utf-8 -*-
"""36.0 Alpha 4 — 16 DAYS ANNIVERSARY 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DAYS ANNIVERSARY','wn_desc36a4':'16 天纪念版：周年中心、纪念壁纸、里程碑时间线与成就徽章。',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'周年中心','wn36a4_center_d':'概览、里程碑、成就徽章与可复制的纪念卡片。',
  'wn36a4_theme':'纪念主题','wn36a4_theme_d':'桌面加入金色与紫色周年渐变，开始菜单显示纪念横幅，首次启动有彩纸效果。',
  'wn36a4_settings':'设置与诊断','wn36a4_settings_d':'Fluent 设置新增“庆祝”页；诊断中心加入周年中心检查。',
  'welcome_body_v36a4':'安装已完成。36.0 Alpha 4：16 天纪念版。',
  'app_anniversary':'16 天周年中心','set_celebration':'庆祝',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'天','v36a4_hero_sub':'从第一行代码到第 36 个大版本，每一步都算数。',
  'v36a4_versions':'个大版本','v36a4_langs':'种语言','v36a4_ideas':'个想法',
  'v36a4_tab_overview':'概览','v36a4_tab_timeline':'时间线','v36a4_tab_badges':'成就','v36a4_tab_share':'分享',
  'v36a4_hl1':'16 天','v36a4_hl1_d':'从项目启动到 Alpha 4，连续迭代 16 天。','v36a4_hl2':'36 个大版本','v36a4_hl2_d':'从 22.0 到 36.0，功能线持续推进。',
  'v36a4_hl3':'11 种语言','v36a4_hl3_d':'界面语言包覆盖主要使用场景。','v36a4_hl4':'独立项目','v36a4_hl4_d':'Winexplore 作为全新代码库独立存在。',
  'v36a4_m1':'项目启动','v36a4_m1_d':'第一版外壳、安装流程与桌面体验落地。','v36a4_m2':'真实外壳行为','v36a4_m2_d':'右键菜单、贴靠布局与窗口交互增强。',
  'v36a4_m3':'Fluent 设置重写','v36a4_m3_d':'设置页完全重写，加入明暗主题与即时生效。','v36a4_m4':'34.0 正式版','v36a4_m4_d':'磁盘管理加强，新增控制中心与版本中心。',
  'v36a4_m5':'35.0 智能与效率','v36a4_m5_d':'助手、剪贴板、通知、专注与便签上线。','v36a4_m6':'36.0 多任务纪念版','v36a4_m6_d':'工作区、贴靠实验室、邮件与通知 2.0，以及 16 天纪念。',
  'v36a4_b1':'连续 16 天','v36a4_b2':'36 个大版本','v36a4_b3':'11 种语言','v36a4_b4':'无限后续',
  'v36a4_share_d':'复制下面的纪念卡片，分享这 16 天的成果。','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 天 / 36 个大版本 / 11 种语言 / 无限后续。\n感谢一路同行。',
  'v36a4_copy':'复制纪念卡片','v36a4_confetti':'放彩纸','v36a4_copied':'已复制到剪贴板',
  'v36a4_set_theme':'周年纪念主题','v36a4_set_theme_d':'桌面与开始菜单显示 16 天纪念视觉。','v36a4_set_confetti':'首次启动彩纸','v36a4_set_confetti_d':'首次进入时显示庆祝彩纸。',
  'v36a4_link_d':'打开 16 天周年中心。','v36a4_banner_sub':'打开周年中心查看里程碑','v36a4_c':'周年中心'
 },
 'zh-TW': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DAYS ANNIVERSARY','wn_desc36a4':'16 天紀念版：週年中心、紀念桌布、里程碑時間線與成就勳章。',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'週年中心','wn36a4_center_d':'概覽、里程碑、成就勳章與可複製的紀念卡片。',
  'wn36a4_theme':'紀念主題','wn36a4_theme_d':'桌面加入金色與紫色週年漸層，開始功能表顯示紀念橫幅，首次啟動有彩紙效果。',
  'wn36a4_settings':'設定與診斷','wn36a4_settings_d':'Fluent 設定新增「慶祝」頁；診斷中心加入週年中心檢查。',
  'welcome_body_v36a4':'安裝已完成。36.0 Alpha 4：16 天紀念版。',
  'app_anniversary':'16 天週年中心','set_celebration':'慶祝',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'天','v36a4_hero_sub':'從第一行程式碼到第 36 個大版本，每一步都算數。',
  'v36a4_versions':'個大版本','v36a4_langs':'種語言','v36a4_ideas':'個想法',
  'v36a4_tab_overview':'概覽','v36a4_tab_timeline':'時間線','v36a4_tab_badges':'成就','v36a4_tab_share':'分享',
  'v36a4_hl1':'16 天','v36a4_hl1_d':'從專案啟動到 Alpha 4，連續迭代 16 天。','v36a4_hl2':'36 個大版本','v36a4_hl2_d':'從 22.0 到 36.0，功能線持續推進。',
  'v36a4_hl3':'11 種語言','v36a4_hl3_d':'介面語言包覆蓋主要使用場景。','v36a4_hl4':'獨立專案','v36a4_hl4_d':'Winexplore 作為全新程式碼庫獨立存在。',
  'v36a4_m1':'專案啟動','v36a4_m1_d':'第一版外殼、安裝流程與桌面體驗落地。','v36a4_m2':'真實外殼行為','v36a4_m2_d':'右鍵選單、貼靠配置與視窗互動增強。',
  'v36a4_m3':'Fluent 設定重寫','v36a4_m3_d':'設定頁完全重寫，加入明暗主題與即時生效。','v36a4_m4':'34.0 正式版','v36a4_m4_d':'磁碟管理加強，新增控制中心與版本中心。',
  'v36a4_m5':'35.0 智慧與效率','v36a4_m5_d':'助理、剪貼簿、通知、專注與便箋上線。','v36a4_m6':'36.0 多工紀念版','v36a4_m6_d':'工作區、貼靠實驗室、郵件與通知 2.0，以及 16 天紀念。',
  'v36a4_b1':'連續 16 天','v36a4_b2':'36 個大版本','v36a4_b3':'11 種語言','v36a4_b4':'無限後續',
  'v36a4_share_d':'複製下面的紀念卡片，分享這 16 天的成果。','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 天 / 36 個大版本 / 11 種語言 / 無限後續。\n感謝一路同行。',
  'v36a4_copy':'複製紀念卡片','v36a4_confetti':'放彩紙','v36a4_copied':'已複製到剪貼簿',
  'v36a4_set_theme':'週年紀念主題','v36a4_set_theme_d':'桌面與開始功能表顯示 16 天紀念視覺。','v36a4_set_confetti':'首次啟動彩紙','v36a4_set_confetti_d':'首次進入時顯示慶祝彩紙。',
  'v36a4_link_d':'開啟 16 天週年中心。','v36a4_banner_sub':'開啟週年中心查看里程碑','v36a4_c':'週年中心'
 },
 'en-US': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DAYS ANNIVERSARY','wn_desc36a4':'16-day anniversary: Anniversary Center, celebratory wallpaper, timeline and achievement badges.',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'Anniversary Center','wn36a4_center_d':'Overview, milestones, achievement badges and a shareable card.',
  'wn36a4_theme':'Anniversary theme','wn36a4_theme_d':'Gold and violet desktop gradient, Start menu banner and first-run confetti.',
  'wn36a4_settings':'Settings & diagnostics','wn36a4_settings_d':'A Celebration page in Fluent Settings and an Anniversary Center diagnostics check.',
  'welcome_body_v36a4':'Setup is complete. 36.0 Alpha 4: 16 DAYS ANNIVERSARY.',
  'app_anniversary':'16 Days Anniversary','set_celebration':'Celebration',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'days','v36a4_hero_sub':'From the first line of code to major version 36 — every step counts.',
  'v36a4_versions':'major versions','v36a4_langs':'languages','v36a4_ideas':'ideas',
  'v36a4_tab_overview':'Overview','v36a4_tab_timeline':'Timeline','v36a4_tab_badges':'Badges','v36a4_tab_share':'Share',
  'v36a4_hl1':'16 days','v36a4_hl1_d':'From project start to Alpha 4, 16 days of continuous iteration.','v36a4_hl2':'36 major versions','v36a4_hl2_d':'From 22.0 to 36.0, the feature line kept moving.',
  'v36a4_hl3':'11 languages','v36a4_hl3_d':'Localization covers the main usage scenarios.','v36a4_hl4':'Separate project','v36a4_hl4_d':'Winexplore lives as a clean-room codebase.',
  'v36a4_m1':'Project start','v36a4_m1_d':'First shell, setup flow and desktop experience.','v36a4_m2':'Real shell behavior','v36a4_m2_d':'Context menus, snap layouts and window interactions enhanced.',
  'v36a4_m3':'Fluent Settings rewrite','v36a4_m3_d':'Settings fully rewritten with light/dark themes and live apply.','v36a4_m4':'34.0 Release','v36a4_m4_d':'Disk Management enhanced; Control Center and Release Hub added.',
  'v36a4_m5':'35.0 AI & Productivity','v36a4_m5_d':'Assistant, clipboard, notifications, focus and stickies shipped.','v36a4_m6':'36.0 Multitasking & Anniversary','v36a4_m6_d':'Workspaces, Snap Lab, Mail & Notifications 2.0, and the 16-day mark.',
  'v36a4_b1':'16 days strong','v36a4_b2':'36 major versions','v36a4_b3':'11 languages','v36a4_b4':'Infinite next',
  'v36a4_share_d':'Copy the anniversary card below and share these 16 days.','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 days / 36 major versions / 11 languages / infinite next.\nThanks for coming along.',
  'v36a4_copy':'Copy card','v36a4_confetti':'Drop confetti','v36a4_copied':'Copied to clipboard',
  'v36a4_set_theme':'Anniversary theme','v36a4_set_theme_d':'Show the 16-day visuals on desktop and Start.','v36a4_set_confetti':'First-run confetti','v36a4_set_confetti_d':'Show celebration confetti on first entry.',
  'v36a4_link_d':'Open the 16 Days Anniversary Center.','v36a4_banner_sub':'Open Anniversary Center for milestones','v36a4_c':'Anniversary Center'
 },
 'ja-JP': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DAYS ANNIVERSARY','wn_desc36a4':'16 日記念版：アニバーサリー センター、記念テーマ、タイムライン、実績バッジ。',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'アニバーサリー センター','wn36a4_center_d':'概要、マイルストーン、実績バッジ、共有カード。',
  'wn36a4_theme':'記念テーマ','wn36a4_theme_d':'デスクトップに金色と紫のグラデーション、スタートにバナー、初回起動に紙吹雪。',
  'wn36a4_settings':'設定と診断','wn36a4_settings_d':'Fluent 設定に「お祝い」ページ、診断にアニバーサリー チェックを追加。',
  'welcome_body_v36a4':'インストールが完了しました。36.0 Alpha 4：16 日記念版。',
  'app_anniversary':'16 日アニバーサリー','set_celebration':'お祝い',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'日','v36a4_hero_sub':'最初のコードからメジャー 36 まで、すべての一歩が意味があります。',
  'v36a4_versions':'メジャー版','v36a4_langs':'言語','v36a4_ideas':'アイデア',
  'v36a4_tab_overview':'概要','v36a4_tab_timeline':'タイムライン','v36a4_tab_badges':'実績','v36a4_tab_share':'共有',
  'v36a4_hl1':'16 日','v36a4_hl1_d':'プロジェクト開始から Alpha 4 まで 16 日間、連続して反復しました。','v36a4_hl2':'36 メジャー版','v36a4_hl2_d':'22.0 から 36.0 へ機能を積み上げました。',
  'v36a4_hl3':'11 言語','v36a4_hl3_d':'主要な利用場面をカバーする言語パック。','v36a4_hl4':'独立プロジェクト','v36a4_hl4_d':'Winexplore はクリーンな別コードベースです。',
  'v36a4_m1':'プロジェクト開始','v36a4_m1_d':'初代シェル、セットアップ、デスクトップ体験。','v36a4_m2':'実シェル動作','v36a4_m2_d':'右クリック、スナップ、ウィンドウ操作を強化。',
  'v36a4_m3':'Fluent 設定の書き換え','v36a4_m3_d':'設定を全面的に書き換え、明暗テーマと即時適用に対応。','v36a4_m4':'34.0 リリース','v36a4_m4_d':'ディスク管理強化、コントロール センターとリリース ハブ。',
  'v36a4_m5':'35.0 生産性','v36a4_m5_d':'アシスタント、クリップボード、通知、フォーカス、付箋。','v36a4_m6':'36.0 マルチタスク記念版','v36a4_m6_d':'ワークスペース、スナップ ラボ、メールと通知 2.0、16 日記念。',
  'v36a4_b1':'16 日継続','v36a4_b2':'36 メジャー版','v36a4_b3':'11 言語','v36a4_b4':'無限の次へ',
  'v36a4_share_d':'下の記念カードをコピーして 16 日間を共有しましょう。','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 日 / 36 メジャー版 / 11 言語 / 無限の次へ。\n同行ありがとう。',
  'v36a4_copy':'カードをコピー','v36a4_confetti':'紙吹雪','v36a4_copied':'クリップボードにコピーしました',
  'v36a4_set_theme':'記念テーマ','v36a4_set_theme_d':'デスクトップとスタートに 16 日記念のビジュアルを表示。','v36a4_set_confetti':'初回紙吹雪','v36a4_set_confetti_d':'初回進入時に紙吹雪を表示。',
  'v36a4_link_d':'16 日アニバーサリー センターを開きます。','v36a4_banner_sub':'アニバーサリー センターでマイルストーンを見る','v36a4_c':'アニバーサリー センター'
 },
 'ko-KR': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DAYS ANNIVERSARY','wn_desc36a4':'16일 기념판: 기념 센터, 테마, 타임라인, 업적 배지.',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'기념 센터','wn36a4_center_d':'개요, 이정표, 업적 배지, 공유 카드.',
  'wn36a4_theme':'기념 테마','wn36a4_theme_d':'금색과 보라색 데스크톱 그라데이션, 시작 메뉴 배너, 첫 실행 색종이.',
  'wn36a4_settings':'설정 및 진단','wn36a4_settings_d':'Fluent 설정에“축하”페이지, 진단에 기념 센터 검사를 추가했습니다.',
  'welcome_body_v36a4':'설치가 완료되었습니다. 36.0 Alpha 4: 16일 기념판.',
  'app_anniversary':'16일 기념 센터','set_celebration':'축하',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'일','v36a4_hero_sub':'첫 코드부터 메이저 36까지, 모든 걸음이 의미 있습니다.',
  'v36a4_versions':'메이저 버전','v36a4_langs':'언어','v36a4_ideas':'아이디어',
  'v36a4_tab_overview':'개요','v36a4_tab_timeline':'타임라인','v36a4_tab_badges':'업적','v36a4_tab_share':'공유',
  'v36a4_hl1':'16일','v36a4_hl1_d':'프로젝트 시작부터 Alpha 4까지 16일 연속 반복.','v36a4_hl2':'36개 메이저 버전','v36a4_hl2_d':'22.0에서 36.0까지 기능을 이어갔습니다.',
  'v36a4_hl3':'11개 언어','v36a4_hl3_d':'주요 사용 시나리오를 포괄하는 언어 팩.','v36a4_hl4':'독립 프로젝트','v36a4_hl4_d':'Winexplore는 별도 코드베이스입니다.',
  'v36a4_m1':'프로젝트 시작','v36a4_m1_d':'첫 셸, 설치 흐름, 데스크톱 경험.','v36a4_m2':'실제 셸 동작','v36a4_m2_d':'오른쪽 클릭, 스냅, 창 상호작용 강화.',
  'v36a4_m3':'Fluent 설정 재작성','v36a4_m3_d':'설정을 전면 재작성하고 밝기/어두움 테마와 즉시 적용 추가.','v36a4_m4':'34.0 릴리스','v36a4_m4_d':'디스크 관리 강화, 제어 센터와 릴리스 허브.',
  'v36a4_m5':'35.0 생산성','v36a4_m5_d':'어시스턴트, 클립보드, 알림, 집중, 메모.','v36a4_m6':'36.0 멀티태스킹 기념판','v36a4_m6_d':'작업 영역, 스냅 실험실, 메일과 알림 2.0, 16일 기념.',
  'v36a4_b1':'16일 연속','v36a4_b2':'36개 메이저','v36a4_b3':'11개 언어','v36a4_b4':'무한한 다음',
  'v36a4_share_d':'아래 기념 카드를 복사해 16일을 공유하세요.','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16일 / 36개 메이저 / 11개 언어 / 무한한 다음.\n함께해 주셔서 감사합니다.',
  'v36a4_copy':'카드 복사','v36a4_confetti':'색종이','v36a4_copied':'클립보드에 복사했습니다',
  'v36a4_set_theme':'기념 테마','v36a4_set_theme_d':'데스크톱과 시작 메뉴에 16일 기념 비주얼 표시.','v36a4_set_confetti':'첫 실행 색종이','v36a4_set_confetti_d':'첫 진입 시 색종이 표시.',
  'v36a4_link_d':'16일 기념 센터를 엽니다.','v36a4_banner_sub':'기념 센터에서 이정표 보기','v36a4_c':'기념 센터'
 }
}


def apply():
    for code, data in KEYS.items():
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path):
            continue
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
