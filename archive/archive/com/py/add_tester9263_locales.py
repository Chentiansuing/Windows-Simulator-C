# -*- coding: utf-8 -*-
"""Tester 26341.9263 - 11-language patch (Unstable Apps Edition)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

# (English, zh-CN) pairs. Other languages fall back to English, as in earlier stages.
PAIRS = {
    'app_photoviewer9263': ('Photo Viewer', '照片查看器'),
    'app_archiver9263': ('Archive Tool', '归档工具'),
    'app_diskclean9263': ('Disk Cleaner', '磁盘清理'),
    'v9263_hub_sub': ('Three everyday little tools — view photos, pack files, clean up junk.', '三个日常小工具——看看照片、打个包、清清垃圾。'),
    'v9263_note': ('Local simulation only: nothing is uploaded, no real accounts are accessed.', '本地模拟工具：不上传、不访问真实账户。'),
    'pv_gallery': ('Photo library', '照片库'),
    'pv_prev': ('Previous', '上一张'),
    'pv_next': ('Next', '下一张'),
    'pv_full': ('View full screen', '全屏查看'),
    'pv_rotate': ('Rotate', '旋转'),
    'pv_full_hint': ('Full-screen view', '已进入全屏查看'),
    'pv_of': ('{a} / {b}', '{a} / {b}'),
    'ar_files': ('Choose files', '选择文件'),
    'ar_zip': ('Create ZIP', '创建 ZIP'),
    'ar_exe': ('Create self-extracting package', '创建自解压包'),
    'ar_extract': ('Extract here', '解压到此处'),
    'ar_selected': ('{n} selected', '已选 {n} 个'),
    'ar_done': ('Archive complete', '打包完成'),
    'ar_done_zip': ('Created archive.zip (simulated)', '已生成 archive.zip（模拟）'),
    'ar_empty': ('Select files first', '请先勾选文件'),
    'ar_extract_done': ('Extracted (simulated)', '已解压（模拟）'),
    'dc_items': ('Items to clean', '可清理项'),
    'dc_scan': ('Scan', '扫描'),
    'dc_clean': ('Start cleaning', '开始清理'),
    'dc_restart': ('Restart to finish', '重启以完成清理'),
    'dc_scanning': ('Scanning…', '正在扫描…'),
    'dc_freed': ('Freed {n} MB', '已释放 {n} MB'),
    'dc_done': ('Cleanup complete', '清理完成'),
    'dc_temp': ('Temporary files', '临时文件'),
    'dc_cache': ('Thumbnail cache', '缩略图缓存'),
    'dc_recycle': ('Recycle Bin', '回收站'),
    'dc_logs': ('Old logs', '旧日志'),
    'dc_tip': ('Select the items to clean, then start cleaning.', '选择要清理的项目，然后开始清理。'),
    'v9263_notresp': ('Not Responding', '无响应'),
    'v9263_forceclose': ('Force close', '强制结束'),
    'v9263_restart': ('Restart', '重新启动'),
    'v9263_retry': ('Retry', '重试'),
    'v9263_cancel': ('Cancel', '取消'),
    'v9263_ok': ('OK', '确定'),
    'v9263_recovered': ('Recovered', '已恢复'),
    'v9263_bug_note': ('Simulated fault — demo only, never touches the real system.', '演示故障 · 仅模拟，不影响真实系统'),
    'wn9263_title': ('Tester 26341.9263 — Unstable Apps Edition', 'Tester 26341.9263 — 不稳定应用版'),
    'wn_desc9263': ('Three ordinary utility apps — a photo viewer, an archive tool and a disk cleaner — with a few well-known rough edges in this build.', '三个普通小工具——照片查看器、归档工具与磁盘清理——这个版本里有些众所周知的小毛病。'),
    'wn_v9263': ('PHOTO VIEWER · ARCHIVE TOOL · DISK CLEANER', '照片查看器 · 归档工具 · 磁盘清理'),
    'wn9263_photo': ('Photo Viewer', '照片查看器'),
    'wn9263_photo_d': ('Browse a local photo library with full-screen and rotate. A handy little gallery.', '浏览本地照片库，支持全屏与旋转。顺手的小相册。'),
    'wn9263_archive': ('Archive Tool', '归档工具'),
    'wn9263_archive_d': ('Pick files and build a ZIP or a self-extracting package. Compress and extract in a click.', '勾选文件打包成 ZIP 或自解压包，一键压缩与解压。'),
    'wn9263_clean': ('Disk Cleaner', '磁盘清理'),
    'wn9263_clean_d': ('Scan and clear temporary files, thumbnail caches and old logs to free up space.', '扫描并清理临时文件、缩略图缓存与旧日志，腾出空间。'),
    'wn9263_honest': ('Honest identity', '如实标注'),
    'wn9263_honest_d': ('Badges, BUILD_INFO and the local server all report the real 26341.9263 build. Earlier releases remain available.', '徽标、BUILD_INFO 与本地服务器均显示真实的 26341.9263，旧版本功能仍在。'),
    'welcome_body_9263': ('Setup is complete. Windows Simulator Tester 26341.9263 adds a photo viewer, an archive tool and a disk cleaner.', '安装已完成。Windows Simulator Tester 26341.9263 加入照片查看器、归档工具与磁盘清理。'),
    'c4_g_super9263': ('9263: utility apps', '9263：实用小工具'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '9263 locale key sets differ'


def apply():
    for code, data in KEYS.items():
        p = os.path.join(BASE, code + '.json')
        if not os.path.isfile(p):
            continue
        with io.open(p, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(p, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
