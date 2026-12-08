<?php
/**
 * Plugin Name: GERTIO Front
 * Description: Phục vụ giao diện GERTIO (bản build Next.js, giống bản WINDUCA) từ bên trong WordPress: trang tĩnh, tệp /_next, /images, /brand và điểm nhận form liên hệ. Trang không có trong gói (ví dụ Hệ cửa) vẫn do WordPress xử lý.
 * Version: 1.0.0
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
    if (preg_match('#^/(_next|images|brand)/#', $path) || $path === '/favicon.ico') {
        foreach (array(GERTIO_FRONT_DIR, WP_PLUGIN_DIR . '/gertio-front-anh/site/') as $goc) {
            $tep = $goc . ltrim($path, '/');
            if (is_file($tep)) { gertio_front_gui_tep($tep, true); }
        }
        return;
    }
    // Trang HTML: /, /gioi-thieu/, ...  (chỉ GET/HEAD, trang có trong gói)
    if (!in_array($_SERVER['REQUEST_METHOD'], array('GET', 'HEAD'), true)) { return; }
    if (preg_match('#\.[a-z0-9]{2,5}$#i', $path) && !preg_match('#/index\.txt$#', $path)) { return; }
    $p = trim($path, '/');
    $tep = GERTIO_FRONT_DIR . ($p === '' ? '' : $p . '/') . 'index.html';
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

/**
 * Trang Hệ cửa (/he-cua/): dùng khung (header, hero, footer) của bản Next.js, rồi sau khi trang đã khởi động xong
 * thay phần thân bằng danh sách 39 hệ do theme con WordPress dựng (dữ liệu sửa được trong mục "Hệ cửa" của wp-admin).
 */
add_action('template_redirect', function () {
    if (!is_page('he-cua') || !function_exists('winduca_he_cua_du_lieu')) { return; }
    $khung = GERTIO_FRONT_DIR . 'gioi-thieu/index.html';
    if (!is_file($khung)) { return; }
    $html = file_get_contents($khung);
    $html = preg_replace('#<title>[^<]*</title>#u', '<title>Hệ cửa | GERTIO</title>', $html, 1);
    $d = get_stylesheet_directory_uri();
    $du = wp_json_encode(winduca_he_cua_du_lieu(), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG);
    $cfg = wp_json_encode(array(
        'assets' => $d . '/assets', 'lienHe' => home_url('/lien-he/'), 'hotline' => '0947 686 668', 'tel' => 'tel:0947686668',
        'css' => $d . '/assets/css/he-cua.css?v=' . (defined('WD_VER') ? WD_VER : '1'), 'js' => $d . '/assets/js/he-cua.js?v=' . (defined('WD_VER') ? WD_VER : '1'),
    ), JSON_UNESCAPED_SLASHES);
    $nhung = '<script type="application/json" id="wd-hc-du-lieu">' . $du . '</script><script>(function(){var C=' . $cfg . ';'
        . 'function lam(){var m=document.getElementById("noi-dung");if(!m||!m.firstElementChild){return setTimeout(lam,200);}'
        . 'var h=m.firstElementChild;var n=h.querySelector(".nhan-muc");if(n){n.lastChild.textContent="Hệ cửa";}'
        . 'var t=h.querySelector("h1");if(t){t.textContent="Hệ cửa nhôm kiến trúc GERTIO";}'
        . 'var p=t&&t.nextElementSibling;if(p){p.textContent="Lọc theo dòng hệ, loại cửa và đặc điểm. Mỗi hệ có ảnh 3D và bản vẽ kỹ thuật 2D; thông số hiển thị khi GERTIO công bố.";}'
        . 'while(h.nextSibling){h.nextSibling.remove();}'
        . 'var s=document.createElement("section");s.className="mx-auto max-w-[1440px] px-5 md:px-10";s.style.padding="48px 0 80px";'
        . 's.innerHTML=\'<div id="wd-hc" data-assets="\'+C.assets+\'" data-lien-he="\'+C.lienHe+\'" data-hotline="\'+C.hotline+\'" data-tel="\'+C.tel+\'"></div>\';m.appendChild(s);'
        . 'var l=document.createElement("link");l.rel="stylesheet";l.href=C.css;document.head.appendChild(l);'
        . 'var j=document.createElement("script");j.src=C.js;document.body.appendChild(j);document.title="Hệ cửa | GERTIO";}'
        . 'function bat(){setTimeout(lam,900);}if(document.readyState==="complete"){bat();}else{window.addEventListener("load",bat);}})();</script>';
    $html = str_replace('</body>', $nhung . '</body>', $html);
    nocache_headers();
    status_header(200);
    header('Content-Type: text/html; charset=UTF-8');
    echo $html;
    exit;
});
