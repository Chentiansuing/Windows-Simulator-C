# -*- coding: utf-8 -*-
"""36.0 Alpha 1 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36':'36.0 α1','wn36_title':'36.0 Alpha 1 有什么新功能','wn_desc36':'36.0 Alpha 1 多任务基础版：工作区管理、贴靠实验室与窗口分组。',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'工作区管理','wn36_work_d':'重命名虚拟桌面、查看窗口数量、切换桌面并把窗口移动到其他桌面。',
  'wn36_snap':'贴靠实验室','wn36_snap_d':'用六种布局卡片把当前窗口贴靠到左、右或四个象限。',
  'wn36_groups':'窗口分组','wn36_groups_d':'给窗口设置颜色分组，标题栏显示分组色，并按组最小化或恢复。',
  'welcome_body_v36':'安装已完成。36.0 Alpha 1 多任务基础版：工作区、贴靠实验室与窗口分组。',
  'app_workspaces':'工作区','app_snaplab':'贴靠实验室','app_windowgroups':'窗口分组','set_workspace':'工作区与多任务',
  'v36_work_sub':'管理虚拟桌面和当前桌面上的窗口。','v36_desk':'桌面 {n}','v36_windows':'个窗口','v36_add_desk':'新建桌面','v36_switch':'切换','v36_close':'关闭','v36_rename':'重命名桌面',
  'v36_move_windows':'移动当前桌面的窗口','v36_focus':'聚焦','v36_no_windows':'当前桌面没有窗口。',
  'v36_snap_sub':'把当前窗口贴靠到常用布局。','v36_left':'左半屏','v36_right':'右半屏','v36_tl':'左上','v36_tr':'右上','v36_bl':'左下','v36_br':'右下','v36_snap_hint':'选择布局后，当前聚焦窗口会立即贴靠。',
  'v36_group_sub':'按颜色分组窗口并批量操作。','v36_none':'无','v36_blue':'蓝色','v36_green':'绿色','v36_purple':'紫色','v36_orange':'橙色','v36_hide':'按组最小化','v36_show_all':'显示全部',
  'v36_link_work_d':'管理工作区与虚拟桌面。','v36_link_snap_d':'打开贴靠布局实验室。','v36_link_groups_d':'打开窗口分组管理。',
  'v36_c_work':'工作区管理','v36_c_snap':'贴靠实验室','v36_c_groups':'窗口分组'
 },
 'zh-TW': {
  'version_v36':'36.0 α1','wn36_title':'36.0 Alpha 1 有什麼新功能','wn_desc36':'36.0 Alpha 1 多工基礎版：工作區管理、貼靠實驗室與視窗分組。',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'工作區管理','wn36_work_d':'重新命名虛擬桌面、檢視視窗數量、切換桌面並把視窗移動到其他桌面。',
  'wn36_snap':'貼靠實驗室','wn36_snap_d':'用六種配置卡片把目前視窗貼靠到左、右或四個象限。',
  'wn36_groups':'視窗分組','wn36_groups_d':'為視窗設定色彩分組，標題列顯示分組色彩，並依分組最小化或還原。',
  'welcome_body_v36':'安裝已完成。36.0 Alpha 1 多工基礎版：工作區、貼靠實驗室與視窗分組。',
  'app_workspaces':'工作區','app_snaplab':'貼靠實驗室','app_windowgroups':'視窗分組','set_workspace':'工作區與多工',
  'v36_work_sub':'管理虛擬桌面與目前桌面上的視窗。','v36_desk':'桌面 {n}','v36_windows':'個視窗','v36_add_desk':'新增桌面','v36_switch':'切換','v36_close':'關閉','v36_rename':'重新命名桌面',
  'v36_move_windows':'移動目前桌面的視窗','v36_focus':'聚焦','v36_no_windows':'目前桌面沒有視窗。',
  'v36_snap_sub':'把目前視窗貼靠到常用配置。','v36_left':'左半螢幕','v36_right':'右半螢幕','v36_tl':'左上','v36_tr':'右上','v36_bl':'左下','v36_br':'右下','v36_snap_hint':'選擇配置後，目前聚焦的視窗會立即貼靠。',
  'v36_group_sub':'依色彩分組視窗並批次操作。','v36_none':'無','v36_blue':'藍色','v36_green':'綠色','v36_purple':'紫色','v36_orange':'橙色','v36_hide':'依分組最小化','v36_show_all':'顯示全部',
  'v36_link_work_d':'管理工作區與虛擬桌面。','v36_link_snap_d':'開啟貼靠配置實驗室。','v36_link_groups_d':'開啟視窗分組管理。',
  'v36_c_work':'工作區管理','v36_c_snap':'貼靠實驗室','v36_c_groups':'視窗分組'
 },
 'en-US': {
  'version_v36':'36.0 α1','wn36_title':"What's new in 36.0 Alpha 1",'wn_desc36':'36.0 Alpha 1 multitasking foundation: workspace management, Snap Lab and window groups.',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'Workspace management','wn36_work_d':'Rename virtual desktops, see window counts, switch desktops and move windows between them.',
  'wn36_snap':'Snap Lab','wn36_snap_d':'Use six layout cards to snap the current window left, right or into a quadrant.',
  'wn36_groups':'Window groups','wn36_groups_d':'Color-code windows, show the group color on the title bar and minimize or restore by group.',
  'welcome_body_v36':'Setup is complete. 36.0 Alpha 1 multitasking foundation: workspaces, Snap Lab and window groups.',
  'app_workspaces':'Workspaces','app_snaplab':'Snap Lab','app_windowgroups':'Window Groups','set_workspace':'Workspaces & multitasking',
  'v36_work_sub':'Manage virtual desktops and windows on the current desktop.','v36_desk':'Desktop {n}','v36_windows':'windows','v36_add_desk':'New desktop','v36_switch':'Switch','v36_close':'Close','v36_rename':'Rename desktop',
  'v36_move_windows':'Move windows on the current desktop','v36_focus':'Focus','v36_no_windows':'No windows on the current desktop.',
  'v36_snap_sub':'Snap the current window to common layouts.','v36_left':'Left half','v36_right':'Right half','v36_tl':'Top left','v36_tr':'Top right','v36_bl':'Bottom left','v36_br':'Bottom right','v36_snap_hint':'Pick a layout and the focused window snaps immediately.',
  'v36_group_sub':'Color-code windows and act on a group.','v36_none':'None','v36_blue':'Blue','v36_green':'Green','v36_purple':'Purple','v36_orange':'Orange','v36_hide':'Minimize group','v36_show_all':'Show all',
  'v36_link_work_d':'Manage workspaces and virtual desktops.','v36_link_snap_d':'Open the Snap Lab layout picker.','v36_link_groups_d':'Open window group management.',
  'v36_c_work':'Workspace management','v36_c_snap':'Snap Lab','v36_c_groups':'Window groups'
 },
 'ja-JP': {
  'version_v36':'36.0 α1','wn36_title':'36.0 Alpha 1 の新機能','wn_desc36':'36.0 Alpha 1 マルチタスク基盤：ワークスペース管理、スナップ ラボ、ウィンドウ グループ。',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'ワークスペース管理','wn36_work_d':'仮想デスクトップの名前変更、ウィンドウ数表示、デスクトップ切替、ウィンドウ移動に対応。',
  'wn36_snap':'スナップ ラボ','wn36_snap_d':'6 種類のレイアウトで現在のウィンドウを左右または四隅にスナップします。',
  'wn36_groups':'ウィンドウ グループ','wn36_groups_d':'色でグループ化し、タイトル バーに色を表示。グループ単位で最小化・復元できます。',
  'welcome_body_v36':'インストールが完了しました。36.0 Alpha 1：ワークスペース、スナップ ラボ、ウィンドウ グループ。',
  'app_workspaces':'ワークスペース','app_snaplab':'スナップ ラボ','app_windowgroups':'ウィンドウ グループ','set_workspace':'ワークスペースとマルチタスク',
  'v36_work_sub':'仮想デスクトップと現在のデスクトップのウィンドウを管理します。','v36_desk':'デスクトップ {n}','v36_windows':'ウィンドウ','v36_add_desk':'新しいデスクトップ','v36_switch':'切り替え','v36_close':'閉じる','v36_rename':'名前を変更',
  'v36_move_windows':'現在のデスクトップのウィンドウを移動','v36_focus':'フォーカス','v36_no_windows':'現在のデスクトップにウィンドウはありません。',
  'v36_snap_sub':'一般的なレイアウトにウィンドウをスナップします。','v36_left':'左半分','v36_right':'右半分','v36_tl':'左上','v36_tr':'右上','v36_bl':'左下','v36_br':'右下','v36_snap_hint':'レイアウトを選ぶとフォーカス中のウィンドウがすぐにスナップします。',
  'v36_group_sub':'色でグループ化して一括操作します。','v36_none':'なし','v36_blue':'青','v36_green':'緑','v36_purple':'紫','v36_orange':'オレンジ','v36_hide':'グループを最小化','v36_show_all':'すべて表示',
  'v36_link_work_d':'ワークスペースと仮想デスクトップを管理します。','v36_link_snap_d':'スナップ レイアウトを開きます。','v36_link_groups_d':'ウィンドウ グループ管理を開きます。',
  'v36_c_work':'ワークスペース管理','v36_c_snap':'スナップ ラボ','v36_c_groups':'ウィンドウ グループ'
 },
 'ko-KR': {
  'version_v36':'36.0 α1','wn36_title':'36.0 Alpha 1의 새로운 기능','wn_desc36':'36.0 Alpha 1 멀티태스킹 기반: 작업 영역 관리, 스냅 실험실, 창 그룹.',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'작업 영역 관리','wn36_work_d':'가상 데스크톱 이름 변경, 창 개수 확인, 데스크톱 전환, 창 이동을 지원합니다.',
  'wn36_snap':'스냅 실험실','wn36_snap_d':'여섯 가지 레이아웃으로 현재 창을 왼쪽, 오른쪽 또는 모서리에 스냅합니다.',
  'wn36_groups':'창 그룹','wn36_groups_d':'색으로 그룹화하고 제목 표시줄에 색을 표시하며 그룹별로 최소화하거나 복원합니다.',
  'welcome_body_v36':'설치가 완료되었습니다. 36.0 Alpha 1: 작업 영역, 스냅 실험실, 창 그룹.',
  'app_workspaces':'작업 영역','app_snaplab':'스냅 실험실','app_windowgroups':'창 그룹','set_workspace':'작업 영역 및 멀티태스킹',
  'v36_work_sub':'가상 데스크톱과 현재 데스크톱의 창을 관리합니다.','v36_desk':'데스크톱 {n}','v36_windows':'창','v36_add_desk':'새 데스크톱','v36_switch':'전환','v36_close':'닫기','v36_rename':'이름 바꾸기',
  'v36_move_windows':'현재 데스크톱의 창 이동','v36_focus':'포커스','v36_no_windows':'현재 데스크톱에 창이 없습니다.',
  'v36_snap_sub':'일반적인 레이아웃에 창을 스냅합니다.','v36_left':'왼쪽 절반','v36_right':'오른쪽 절반','v36_tl':'왼쪽 위','v36_tr':'오른쪽 위','v36_bl':'왼쪽 아래','v36_br':'오른쪽 아래','v36_snap_hint':'레이아웃을 선택하면 포커스 중인 창이 즉시 스냅됩니다.',
  'v36_group_sub':'색으로 그룹화하고 일괄 작업합니다.','v36_none':'없음','v36_blue':'파랑','v36_green':'초록','v36_purple':'보라','v36_orange':'주황','v36_hide':'그룹 최소화','v36_show_all':'모두 표시',
  'v36_link_work_d':'작업 영역과 가상 데스크톱을 관리합니다.','v36_link_snap_d':'스냅 레이아웃을 엽니다.','v36_link_groups_d':'창 그룹 관리를 엽니다.',
  'v36_c_work':'작업 영역 관리','v36_c_snap':'스냅 실험실','v36_c_groups':'창 그룹'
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
