<?php
/**
 * Plugin Name: GERTIO Front
 * Description: Phục vụ giao diện GERTIO (bản build Next.js, giống bản WINDUCA) từ bên trong WordPress: trang tĩnh, tệp /_next, /images, /brand và điểm nhận form liên hệ. Trang không có trong gói (ví dụ Hệ cửa) vẫn do WordPress xử lý.
 * Version: 1.1.0
 * Author: GERTIO
 */
if (!defined('ABSPATH')) { exit; }

define('GERTIO_FRONT_DIR', plugin_dir_path(__FILE__) . 'site/');

/** Trả tệp tĩnh từ thư mục site/, kèm kiểu nội dung và bộ nhớ đệm. */
function gertio_front_gui_tep($tep, $cache_dai = true) {
    static $mime = array(
        'html' => 'text/html; charset=UTF-8', 'js' => 'application/javascript; charset=UTF-8', 'css' => 'text/css; charset=UTF-8',
        'txt' => 'text/plain; charset=UTF-8', 'svg' => 'image/svg+xml', 'webp' => 'image/webp', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg',
        'png' => 'image/png', 'woff2' => 'font/woff2', 'woff' => 'font/woff', 'ico' => 'image/x-icon', 'json' => 'application/json', 'xml' => 'application/xml',
    );
    $ext = strtolower(pathinfo($tep, PATHINFO_EXTENSION));
    status_header(200);
    header('Content-Type: ' . (isset($mime[$ext]) ? $mime[$ext] : 'application/octet-stream'));
    header('Content-Length: ' . filesize($tep));
    header('Cache-Control: ' . ($cache_dai ? 'public, max-age=31536000, immutable' : 'public, max-age=300'));
    readfile($tep);
    exit;
}

add_action('plugins_loaded', function () {
    if (is_admin() || (defined('DOING_AJAX') && DOING_AJAX) || (defined('REST_REQUEST') && REST_REQUEST)) { return; }
    $uri = isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '/';
    $path = rawurldecode((string) parse_url($uri, PHP_URL_PATH));
    $home = rtrim((string) parse_url(home_url('/'), PHP_URL_PATH), '/');
    if ($home && strpos($path, $home) === 0) { $path = substr($path, strlen($home)); }
    if ($path === '' || $path[0] !== '/') { $path = '/' . $path; }
    if (strpos($path, '..') !== false || strpos($path, "\0") !== false) { return; }
    if (strpos($path, '/wp-') === 0 || strpos($path, '/xmlrpc') === 0) { return; }

    // Tệp tĩnh: /_next/*, /images/*, /brand/*, favicon
    // Bản tiếng Việt nằm dưới /vi/ (site/vi/...): /vi/_next/* là của riêng bản VI; ảnh, logo dùng chung với bản EN ở gốc.
    if (preg_match('#^/(vi/)?(_next|images|brand)/#', $path) || $path === '/favicon.ico' || $path === '/vi/favicon.ico') {
        $ung_vien = array($path);
        if (strpos($path, '/vi/') === 0 && strpos($path, '/vi/_next/') !== 0) { $ung_vien[] = substr($path, 3); }
        foreach ($ung_vien as $dg) {
            foreach (array(GERTIO_FRONT_DIR, WP_PLUGIN_DIR . '/gertio-front-vi/site/', WP_PLUGIN_DIR . '/gertio-front-anh/site/') as $goc) {
                $tep = $goc . ltrim($dg, '/');
                if (is_file($tep)) { gertio_front_gui_tep($tep, true); }
            }
        }
        $path = end($ung_vien);
        // Ảnh hệ cửa GERTIO nằm trong thư viện Media (uploads/2026/12)
        if (strpos($path, '/images/he-cua-gertio/') === 0) {
            $tep = WP_CONTENT_DIR . '/uploads/2026/12/' . basename($path);
            if (is_file($tep)) { gertio_front_gui_tep($tep, true); }
        }
        return;
    }
    // Trang HTML: /, /gioi-thieu/, ...  (chỉ GET/HEAD, trang có trong gói)
    if (!in_array($_SERVER['REQUEST_METHOD'], array('GET', 'HEAD'), true)) { return; }
    if (preg_match('#\.[a-z0-9]{2,5}$#i', $path) && !preg_match('#/index\.txt$#', $path)) { return; }
    $p = trim($path, '/');
    $tep = GERTIO_FRONT_DIR . ($p === '' ? '' : $p . '/') . 'index.html';
    // Trang tiếng Việt (/vi/...) nằm trong plugin gertio-front-vi (tách riêng vì kích thước gói)
    if (!is_file($tep) && ($p === 'vi' || strpos($p, 'vi/') === 0)) { $tep = WP_PLUGIN_DIR . '/gertio-front-vi/site/' . $p . '/index.html'; }
    if (substr($path, -1) !== '/' && $p !== '' && is_file($tep)) {
        wp_redirect(home_url('/' . $p . '/') . (isset($_SERVER['QUERY_STRING']) && $_SERVER['QUERY_STRING'] !== '' ? '?' . $_SERVER['QUERY_STRING'] : ''), 301);
        exit;
    }
    if (is_file($tep) && !is_file(GERTIO_FRONT_DIR . '_tat/' . ($p === '' ? 'trang-chu' : str_replace('/', '__', $p)))) {
        gertio_front_gui_tep($tep, false);
    }
}, 1);

/** Điểm nhận form: POST /wp-json/gertio/v1/lead (giống /api/lead của bản Next.js). Gửi thư tới info@gertio.com. */
add_action('rest_api_init', function () {
    register_rest_route('gertio/v1', '/lead', array(
        'methods' => 'POST', 'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $r) {
            $tra = function ($ok, $loi, $st) { return new WP_REST_Response(array('ok' => $ok, 'error' => $loi), $st, array('Cache-Control' => 'no-store')); };
            $p = $r->get_params();
            if (!empty($p['website'])) { return new WP_REST_Response(array('ok' => true, 'ma' => 'OK-0000')); }
            $tien = array('sample-box' => 'HM', 'showroom' => 'SR', 'ban-ve' => 'BV', 'tai-lieu' => 'TL', 'lien-he' => 'LH');
            $loai = isset($p['loai']) ? (string) $p['loai'] : '';
            if (!isset($tien[$loai])) { return $tra(false, 'loai', 400); }
            $ten = trim(sanitize_text_field(isset($p['ten']) ? $p['ten'] : ''));
            $sdt = preg_replace('/[\s.\-]/', '', (string) (isset($p['sdt']) ? $p['sdt'] : ''));
            if (mb_strlen($ten) < 2 || !preg_match('/^(\+84|0)(3|5|7|8|9)\d{8}$/', $sdt)) { return $tra(false, 'du-lieu', 400); }
            if (empty($p['dongY'])) { return $tra(false, 'dong-y', 400); }
            $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'x';
            $k = 'gertio_lead_' . md5($ip);
            $n = (int) get_transient($k);
            if ($n >= 5) { return $tra(false, 'qua-nhieu', 429); }
            set_transient($k, $n + 1, HOUR_IN_SECONDS);
            $ma = $tien[$loai] . '-' . wp_rand(1000, 9999);
            $dong = array('Mã: ' . $ma, 'Loại: ' . $loai, 'Họ tên: ' . $ten, 'SĐT: ' . $sdt);
            foreach ($p as $key => $v) {
                if (in_array($key, array('loai', 'ten', 'sdt', 'dongY', 'website'), true) || !is_scalar($v)) { continue; }
                $dong[] = sanitize_key($key) . ': ' . sanitize_textarea_field((string) $v);
            }
            $ok = wp_mail('info@gertio.com', 'GERTIO: yêu cầu mới ' . $ma, implode("\n", $dong), array('Content-Type: text/plain; charset=UTF-8'));
            return $ok ? new WP_REST_Response(array('ok' => true, 'ma' => $ma), 200, array('Cache-Control' => 'no-store')) : $tra(false, 'kho-tu-choi', 502);
        },
    ));
});
