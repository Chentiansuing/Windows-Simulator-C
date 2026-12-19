# -*- coding: utf-8 -*-
"""34.0 Release 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v34r':'34.0','wn34r_title':'34.0 正式版有什么新功能','wn_desc34r':'34.0 正式版：磁盘管理大幅加强，新增控制中心、性能监视器、版本中心，并把存储集成进 Fluent 设置。',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'磁盘管理加强','wn34r_disk_d':'可视化分区图、容量统计、健康状态，以及格式化、压缩、扩展、删除和新建卷操作。',
  'wn34r_apps':'更多系统应用','wn34r_apps_d':'新增控制中心、性能监视器和版本中心；命令面板与开始菜单同步加入入口。',
  'wn34r_storage':'存储设置','wn34r_storage_d':'Fluent 设置新增“存储”页，显示磁盘占用、文件数量，并可一键打开磁盘管理。',
  'welcome_body_v34r':'安装已完成。34.0 正式版：加强的磁盘管理、控制中心、性能监视器与版本中心。',
  'app_diskmgmt':'磁盘管理','app_controlcenter':'控制中心','app_performance':'性能监视器','app_releasehub':'版本中心','set_storage':'存储',
  'v34r_disk_sub':'管理磁盘分区、容量与文件。','v34r_refresh':'刷新','v34r_capacity':'总容量','v34r_used':'已用','v34r_free':'可用','v34r_files':'临时文件',
  'v34r_health_full':'空间不足','v34r_health_busy':'较满','v34r_health_ok':'正常','v34r_new_volume':'新建卷','v34r_format':'格式化','v34r_shrink':'压缩','v34r_extend':'扩展','v34r_delete':'删除',
  'v34r_control_sub':'快速调整无线、夜间模式与系统效果。','v34r_night':'夜间模式','v34r_brightness':'亮度','v34r_volume':'音量',
  'v34r_perf_sub':'查看系统资源与当前窗口进程。','v34r_cpu':'处理器','v34r_memory':'内存','v34r_gpu':'显卡','v34r_disk_usage':'磁盘','v34r_processes':'进程','v34r_none':'暂无',
  'v34r_release_sub':'34.0 正式版主要更新。','v34r_rel_disk':'磁盘管理加强','v34r_rel_disk_d':'可视化分区图、容量统计与完整分区操作。','v34r_rel_apps':'更多系统应用','v34r_rel_apps_d':'控制中心、性能监视器、版本中心全部可用。',
  'v34r_rel_settings':'Fluent 设置补全','v34r_rel_settings_d':'新增存储页，蓝牙、网络、应用、账户页均可操作。','v34r_rel_icons':'Fluent 11 图标','v34r_rel_icons_d':'常用应用换成 Fluent 风格矢量图标。',
  'v34r_open_disk':'打开磁盘管理','v34r_open_disk_d':'进入完整磁盘管理界面。','v34r_storage_sense':'存储感知','v34r_storage_sense_d':'自动清理不需要的临时文件。',
  'v34r_c_disk':'磁盘管理','v34r_c_apps':'系统应用','v34r_c_storage':'存储设置'
 },
 'zh-TW': {
  'version_v34r':'34.0','wn34r_title':'34.0 正式版有什麼新功能','wn_desc34r':'34.0 正式版：磁碟管理大幅加強，新增控制中心、效能監視器、版本中心，並把儲存整合進 Fluent 設定。',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'磁碟管理加強','wn34r_disk_d':'視覺化分割區圖、容量統計、健康狀態，以及格式化、壓縮、擴充、刪除與新增磁碟區操作。',
  'wn34r_apps':'更多系統應用程式','wn34r_apps_d':'新增控制中心、效能監視器與版本中心；命令選擇區與開始功能表同步加入入口。',
  'wn34r_storage':'儲存設定','wn34r_storage_d':'Fluent 設定新增「儲存」頁，顯示磁碟佔用、檔案數量，並可一鍵開啟磁碟管理。',
  'welcome_body_v34r':'安裝已完成。34.0 正式版：加強的磁碟管理、控制中心、效能監視器與版本中心。',
  'app_diskmgmt':'磁碟管理','app_controlcenter':'控制中心','app_performance':'效能監視器','app_releasehub':'版本中心','set_storage':'儲存',
  'v34r_disk_sub':'管理磁碟分割區、容量與檔案。','v34r_refresh':'重新整理','v34r_capacity':'總容量','v34r_used':'已用','v34r_free':'可用','v34r_files':'暫存檔',
  'v34r_health_full':'空間不足','v34r_health_busy':'較滿','v34r_health_ok':'正常','v34r_new_volume':'新增磁碟區','v34r_format':'格式化','v34r_shrink':'壓縮','v34r_extend':'擴充','v34r_delete':'刪除',
  'v34r_control_sub':'快速調整無線、夜間模式與系統效果。','v34r_night':'夜間模式','v34r_brightness':'亮度','v34r_volume':'音量',
  'v34r_perf_sub':'查看系統資源與目前視窗處理程序。','v34r_cpu':'處理器','v34r_memory':'記憶體','v34r_gpu':'顯示卡','v34r_disk_usage':'磁碟','v34r_processes':'處理程序','v34r_none':'暫無',
  'v34r_release_sub':'34.0 正式版主要更新。','v34r_rel_disk':'磁碟管理加強','v34r_rel_disk_d':'視覺化分割區圖、容量統計與完整分割區操作。','v34r_rel_apps':'更多系統應用程式','v34r_rel_apps_d':'控制中心、效能監視器、版本中心全部可用。',
  'v34r_rel_settings':'Fluent 設定補全','v34r_rel_settings_d':'新增儲存頁，藍牙、網路、應用程式、帳戶頁均可操作。','v34r_rel_icons':'Fluent 11 圖示','v34r_rel_icons_d':'常用應用程式換成 Fluent 風格向量圖示。',
  'v34r_open_disk':'開啟磁碟管理','v34r_open_disk_d':'進入完整磁碟管理介面。','v34r_storage_sense':'儲存感知','v34r_storage_sense_d':'自動清理不需要的暫存檔。',
  'v34r_c_disk':'磁碟管理','v34r_c_apps':'系統應用程式','v34r_c_storage':'儲存設定'
 },
 'en-US': {
  'version_v34r':'34.0','wn34r_title':"What's new in 34.0 Release",'wn_desc34r':'34.0 Release: a much stronger Disk Management, new Control Center, Performance Monitor and Release Hub, plus Storage in Fluent Settings.',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'Enhanced Disk Management','wn34r_disk_d':'Visual partition map, capacity statistics, health status, and format, shrink, extend, delete and new volume actions.',
  'wn34r_apps':'More system apps','wn34r_apps_d':'Control Center, Performance Monitor and Release Hub are now available from Start and the Command Palette.',
  'wn34r_storage':'Storage settings','wn34r_storage_d':'A new Storage page in Fluent Settings shows disk usage and file count, with one-click access to Disk Management.',
  'welcome_body_v34r':'Setup is complete. 34.0 Release: enhanced Disk Management, Control Center, Performance Monitor and Release Hub.',
  'app_diskmgmt':'Disk Management','app_controlcenter':'Control Center','app_performance':'Performance Monitor','app_releasehub':'Release Hub','set_storage':'Storage',
  'v34r_disk_sub':'Manage disk partitions, capacity and files.','v34r_refresh':'Refresh','v34r_capacity':'Capacity','v34r_used':'Used','v34r_free':'Free','v34r_files':'Temp files',
  'v34r_health_full':'Low space','v34r_health_busy':'Fairly full','v34r_health_ok':'Healthy','v34r_new_volume':'New volume','v34r_format':'Format','v34r_shrink':'Shrink','v34r_extend':'Extend','v34r_delete':'Delete',
  'v34r_control_sub':'Quickly adjust wireless, night light and system effects.','v34r_night':'Night light','v34r_brightness':'Brightness','v34r_volume':'Volume',
  'v34r_perf_sub':'View system resources and open windows.','v34r_cpu':'CPU','v34r_memory':'Memory','v34r_gpu':'GPU','v34r_disk_usage':'Disk','v34r_processes':'Processes','v34r_none':'None',
  'v34r_release_sub':'Highlights of the 34.0 Release.','v34r_rel_disk':'Enhanced Disk Management','v34r_rel_disk_d':'Visual partition map, capacity statistics and full partition actions.','v34r_rel_apps':'More system apps','v34r_rel_apps_d':'Control Center, Performance Monitor and Release Hub are all usable.',
  'v34r_rel_settings':'Fluent Settings completed','v34r_rel_settings_d':'Storage page added; Bluetooth, Network, Apps and Account pages are actionable.','v34r_rel_icons':'Fluent 11 icons','v34r_rel_icons_d':'Common apps use Fluent-style vector icons.',
  'v34r_open_disk':'Open Disk Management','v34r_open_disk_d':'Open the full Disk Management interface.','v34r_storage_sense':'Storage Sense','v34r_storage_sense_d':'Automatically clean up unneeded temp files.',
  'v34r_c_disk':'Disk Management','v34r_c_apps':'System apps','v34r_c_storage':'Storage settings'
 },
 'ja-JP': {
  'version_v34r':'34.0','wn34r_title':'34.0 リリースの新機能','wn_desc34r':'34.0 リリース：ディスク管理を大幅強化し、コントロール センター、パフォーマンス モニター、リリース ハブを追加。Fluent 設定にストレージも統合しました。',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'ディスク管理の強化','wn34r_disk_d':'(Visual) パーティション マップ、容量統計、正常性、フォーマット/縮小/拡張/削除/新しいボリュームに対応。',
  'wn34r_apps':'追加のシステム アプリ','wn34r_apps_d':'コントロール センター、パフォーマンス モニター、リリース ハブをスタートとコマンド パレットに追加しました。',
  'wn34r_storage':'ストレージ設定','wn34r_storage_d':'Fluent 設定にストレージ ページを追加し、使用量とファイル数を表示。ディスク管理へワンクリックで移動できます。',
  'welcome_body_v34r':'インストールが完了しました。34.0 リリース：強化されたディスク管理、コントロール センター、パフォーマンス モニター、リリース ハブ。',
  'app_diskmgmt':'ディスク管理','app_controlcenter':'コントロール センター','app_performance':'パフォーマンス モニター','app_releasehub':'リリース ハブ','set_storage':'ストレージ',
  'v34r_disk_sub':'パーティション、容量、ファイルを管理します。','v34r_refresh':'更新','v34r_capacity':'総容量','v34r_used':'使用済み','v34r_free':'空き','v34r_files':'一時ファイル',
  'v34r_health_full':'容量不足','v34r_health_busy':'やや多い','v34r_health_ok':'正常','v34r_new_volume':'新しいボリューム','v34r_format':'フォーマット','v34r_shrink':'縮小','v34r_extend':'拡張','v34r_delete':'削除',
  'v34r_control_sub':'ワイヤレス、ナイト ライト、効果をすばやく調整します。','v34r_night':'ナイト ライト','v34r_brightness':'明るさ','v34r_volume':'音量',
  'v34r_perf_sub':'システム資源と開いているウィンドウを表示します。','v34r_cpu':'CPU','v34r_memory':'メモリ','v34r_gpu':'GPU','v34r_disk_usage':'ディスク','v34r_processes':'プロセス','v34r_none':'なし',
  'v34r_release_sub':'34.0 リリースの主な更新。','v34r_rel_disk':'ディスク管理の強化','v34r_rel_disk_d':'パーティション マップ、容量統計、完全な操作に対応。','v34r_rel_apps':'追加のシステム アプリ','v34r_rel_apps_d':'コントロール センター、パフォーマンス モニター、リリース ハブが利用可能。',
  'v34r_rel_settings':'Fluent 設定の完成','v34r_rel_settings_d':'ストレージ ページを追加し、Bluetooth、ネットワーク、アプリ、アカウントを操作可能にしました。','v34r_rel_icons':'Fluent 11 アイコン','v34r_rel_icons_d':'よく使うアプリに Fluent 風ベクター アイコンを採用。',
  'v34r_open_disk':'ディスク管理を開く','v34r_open_disk_d':'完全なディスク管理画面を開きます。','v34r_storage_sense':'ストレージ センサー','v34r_storage_sense_d':'不要な一時ファイルを自動で清理します。',
  'v34r_c_disk':'ディスク管理','v34r_c_apps':'システム アプリ','v34r_c_storage':'ストレージ設定'
 },
 'ko-KR': {
  'version_v34r':'34.0','wn34r_title':'34.0 Release의 새로운 기능','wn_desc34r':'34.0 Release: 디스크 관리를 크게 강화하고 제어 센터, 성능 모니터, 릴리스 허브를 추가했으며 Fluent 설정에 저장소를 통합했습니다.',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'디스크 관리 강화','wn34r_disk_d':'시각적 파티션 맵, 용량 통계, 상태 및 포맷/축소/확장/삭제/새 볼륨 작업을 지원합니다.',
  'wn34r_apps':'추가 시스템 앱','wn34r_apps_d':'제어 센터, 성능 모니터, 릴리스 허브를 시작 메뉴와 명령 팔레트에 추가했습니다.',
  'wn34r_storage':'저장소 설정','wn34r_storage_d':'Fluent 설정에 저장소 페이지를 추가해 사용량과 파일 수를 표시하고 디스크 관리로 바로 이동합니다.',
  'welcome_body_v34r':'설치가 완료되었습니다. 34.0 Release: 강화된 디스크 관리, 제어 센터, 성능 모니터, 릴리스 허브.',
  'app_diskmgmt':'디스크 관리','app_controlcenter':'제어 센터','app_performance':'성능 모니터','app_releasehub':'릴리스 허브','set_storage':'저장소',
  'v34r_disk_sub':'디스크 파티션, 용량 및 파일을 관리합니다.','v34r_refresh':'새로 고침','v34r_capacity':'총 용량','v34r_used':'사용됨','v34r_free':'사용 가능','v34r_files':'임시 파일',
  'v34r_health_full':'공간 부족','v34r_health_busy':'여유 적음','v34r_health_ok':'정상','v34r_new_volume':'새 볼륨','v34r_format':'포맷','v34r_shrink':'축소','v34r_extend':'확장','v34r_delete':'삭제',
  'v34r_control_sub':'무선, 야간 모드 및 시스템 효과를 빠르게 조절합니다.','v34r_night':'야간 모드','v34r_brightness':'밝기','v34r_volume':'볼륨',
  'v34r_perf_sub':'시스템 리소스와 열린 창을 확인합니다.','v34r_cpu':'CPU','v34r_memory':'메모리','v34r_gpu':'GPU','v34r_disk_usage':'디스크','v34r_processes':'프로세스','v34r_none':'없음',
  'v34r_release_sub':'34.0 Release 주요 변경 사항입니다.','v34r_rel_disk':'디스크 관리 강화','v34r_rel_disk_d':'파티션 맵, 용량 통계, 전체 파티션 작업을 지원합니다.','v34r_rel_apps':'추가 시스템 앱','v34r_rel_apps_d':'제어 센터, 성능 모니터, 릴리스 허브를 사용할 수 있습니다.',
  'v34r_rel_settings':'Fluent 설정 완성','v34r_rel_settings_d':'저장소 페이지를 추가하고 Bluetooth, 네트워크, 앱, 계정 페이지를 조작할 수 있게 했습니다.','v34r_rel_icons':'Fluent 11 아이콘','v34r_rel_icons_d':'자주 쓰는 앱에 Fluent 스타일 벡터 아이콘을 적용했습니다.',
  'v34r_open_disk':'디스크 관리 열기','v34r_open_disk_d':'전체 디스크 관리 화면을 엽니다.','v34r_storage_sense':'저장소 센스','v34r_storage_sense_d':'불필요한 임시 파일을 자동으로 정리합니다.',
  'v34r_c_disk':'디스크 관리','v34r_c_apps':'시스템 앱','v34r_c_storage':'저장소 설정'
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
