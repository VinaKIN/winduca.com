<?php
/**
 * Theme con Flatsome cho GERTIO.
 * Cấu trúc giống flatsome-child của Winboss: functions.php + style.css + assets, nội dung dựng bằng UX Builder.
 */
if (!defined('ABSPATH')) { exit; }

define('WD_VER', '0.2.1');

remove_action('wp_head', 'wp_generator');

// Trình soạn thảo cổ điển như Winboss (UX Builder không cần Gutenberg)
add_filter('use_block_editor_for_post', '__return_false', 10);
add_filter('gutenberg_use_widgets_block_editor', '__return_false');
add_filter('use_widgets_block_editor', '__return_false');

// CSS, phông Montserrat (tiêu đề) và Be Vietnam Pro (nội dung) theo Bộ nhận diện GERTIO v1.1
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('gertio-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@600&family=Be+Vietnam+Pro:wght@300;400;600&display=swap&subset=vietnamese', array(), null);
    wp_enqueue_style('winduca-child', get_stylesheet_uri(), array('flatsome-style'), WD_VER);
}, 20);

// Trang dựng bằng UX Builder: tắt tự thêm thẻ <p> và <br> của WordPress (nó làm vỡ lưới thẻ trong [ux_html])
add_action('wp', function () {
    if (is_page()) {
        remove_filter('the_content', 'wpautop');
        remove_filter('the_excerpt', 'wpautop');
    }
});

// Shortcode [site_menu name="..."] (giống Winboss)
add_shortcode('site_menu', function ($atts) {
    $a = shortcode_atts(array('name' => ''), $atts);
    return wp_nav_menu(array('menu' => $a['name'], 'echo' => false));
});

// Shortcode đường dẫn tới tệp trong theme: [wd_anh f="hero.jpg"]
add_shortcode('wd_anh', function ($atts) {
    $a = shortcode_atts(array('f' => ''), $atts);
    return esc_url(get_stylesheet_directory_uri() . '/assets/images/' . ltrim($a['f'], '/'));
});

// Nạp thiết lập mặc định (màu, phông, header) khi kích hoạt theme
require_once get_stylesheet_directory() . '/inc/thiet-lap.php';
require_once get_stylesheet_directory() . '/inc/he-cua.php';
require_once get_stylesheet_directory() . '/inc/cai-dat.php';
add_action('after_switch_theme', 'winduca_ap_dung_thiet_lap');

// Một lần sau khi cập nhật theme: áp thiết lập thương hiệu GERTIO (logo, màu, phông, header) và tên site
add_action('init', function () {
    if (get_option('gertio_brand_v1') === '1') { return; }
    winduca_ap_dung_thiet_lap();
    update_option('blogname', 'GERTIO');
    update_option('blogdescription', 'Hệ cửa nhôm kiến trúc cao cấp');
    update_option('gertio_brand_v1', '1');
});

// Favicon GERTIO (một lần): dùng ảnh đã tải lên Media
add_action('init', function () {
    if (get_option('gertio_favicon_v1') === '1') { return; }
    $id = attachment_url_to_postid('https://gertio.com/wp-content/uploads/2026/12/gertio-favicon.png');
    if ($id) { update_option('site_icon', $id); update_option('gertio_favicon_v1', '1'); }
});
