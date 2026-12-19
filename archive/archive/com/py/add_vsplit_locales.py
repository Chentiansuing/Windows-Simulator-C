# -*- coding: utf-8 -*-
"""Windows Simulator Tester split locale source."""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {"version_vsplit": "36.0 2102", "wn_split_title": "Windows Simulator Tester 26310.2102 有什么新功能", "wn_desc_split": "项目拆分完成：Windows Simulator Tester 独立运行于 Tester 通道，版本 36.0.26310.2102。", "wn_v_split": "PROJECT SPLIT", "welcome_body_vsplit": "项目拆分完成：Windows Simulator Tester 独立运行于 Tester 通道，版本 36.0.26310.2102。", "app_buildinfo": "Windows Simulator Tester", "set_buildinfo": "Windows Simulator Tester", "v split_sub": "Tester · 36.0.26310.2102", "v split_channel": "Channel", "v split_build": "Build", "v split_repo": "Repository", "v split_info_d": "Open build info.", "wn_split_info": "独立构建信息", "wn_split_info_d": "新增构建信息应用，展示产品名、通道、版本号与仓库标识。", "wn_split_keep": "功能完整保留", "wn_split_keep_d": "继承 36.0 Beta 1 的全部功能、设置、诊断与 11 种语言。", "v split_c_build": "Build info"},
 'zh-TW': {"version_vsplit": "36.0 2102", "wn_split_title": "Windows Simulator Tester 26310.2102 有什麼新功能", "wn_desc_split": "專案拆分完成：Windows Simulator Tester 獨立執行於 Tester 通道，版本 36.0.26310.2102。", "wn_v_split": "PROJECT SPLIT", "welcome_body_vsplit": "專案拆分完成：Windows Simulator Tester 獨立執行於 Tester 通道，版本 36.0.26310.2102。", "app_buildinfo": "Windows Simulator Tester", "set_buildinfo": "Windows Simulator Tester", "v split_sub": "Tester · 36.0.26310.2102", "v split_channel": "Channel", "v split_build": "Build", "v split_repo": "Repository", "v split_info_d": "Open build info.", "wn_split_info": "獨立組建資訊", "wn_split_info_d": "新增組建資訊應用程式，展示產品名稱、通道、版本號與存放庫識別。", "wn_split_keep": "功能完整保留", "wn_split_keep_d": "繼承 36.0 Beta 1 的全部功能、設定、診斷與 11 種語言。", "v split_c_build": "Build info"},
 'en-US': {"version_vsplit": "36.0 2102", "wn_split_title": "Windows Simulator Tester 26310.2102", "wn_desc_split": "Project split complete: Windows Simulator Tester runs on the Tester channel at 36.0.26310.2102.", "wn_v_split": "PROJECT SPLIT", "welcome_body_vsplit": "Project split complete: Windows Simulator Tester runs on the Tester channel at 36.0.26310.2102.", "app_buildinfo": "Windows Simulator Tester", "set_buildinfo": "Windows Simulator Tester", "v split_sub": "Tester · 36.0.26310.2102", "v split_channel": "Channel", "v split_build": "Build", "v split_repo": "Repository", "v split_info_d": "Open build info.", "wn_split_info": "Build info", "wn_split_info_d": "A new build info app shows product name, channel, version and repository identity.", "wn_split_keep": "Features preserved", "wn_split_keep_d": "All 36.0 Beta 1 features, settings, diagnostics and 11 languages are preserved.", "v split_c_build": "Build info"},
 'ja-JP': {"version_vsplit": "36.0 2102", "wn_split_title": "Windows Simulator Tester 26310.2102 の新機能", "wn_desc_split": "プロジェクト分割が完了しました：Windows Simulator Tester は Tester チャネルで 36.0.26310.2102 として動作します。", "wn_v_split": "PROJECT SPLIT", "welcome_body_vsplit": "プロジェクト分割が完了しました：Windows Simulator Tester は Tester チャネルで 36.0.26310.2102 として動作します。", "app_buildinfo": "Windows Simulator Tester", "set_buildinfo": "Windows Simulator Tester", "v split_sub": "Tester · 36.0.26310.2102", "v split_channel": "Channel", "v split_build": "Build", "v split_repo": "Repository", "v split_info_d": "Open build info.", "wn_split_info": "ビルド情報", "wn_split_info_d": "製品名、チャネル、バージョン、リポジトリを表示するアプリを追加しました。", "wn_split_keep": "機能は維持", "wn_split_keep_d": "36.0 Beta 1 の機能、設定、診断、11 言語をすべて維持しています。", "v split_c_build": "Build info"},
 'ko-KR': {"version_vsplit": "36.0 2102", "wn_split_title": "Windows Simulator Tester 26310.2102의 새로운 기능", "wn_desc_split": "프로젝트 분할 완료: Windows Simulator Tester이 Tester 채널에서 36.0.26310.2102로 실행됩니다.", "wn_v_split": "PROJECT SPLIT", "welcome_body_vsplit": "프로젝트 분할 완료: Windows Simulator Tester이 Tester 채널에서 36.0.26310.2102로 실행됩니다.", "app_buildinfo": "Windows Simulator Tester", "set_buildinfo": "Windows Simulator Tester", "v split_sub": "Tester · 36.0.26310.2102", "v split_channel": "Channel", "v split_build": "Build", "v split_repo": "Repository", "v split_info_d": "Open build info.", "wn_split_info": "빌드 정보", "wn_split_info_d": "제품명, 채널, 버전, 저장소를 표시하는 앱을 추가했습니다.", "wn_split_keep": "기능 유지", "wn_split_keep_d": "36.0 Beta 1의 기능, 설정, 진단, 11개 언어를 모두 유지합니다.", "v split_c_build": "Build info"},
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
