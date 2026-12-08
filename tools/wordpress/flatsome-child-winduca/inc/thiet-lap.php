<?php
/** Thiết lập Flatsome cho GERTIO: các khóa theme_mod dùng đúng tên trong preset của Flatsome. */
if (!defined('ABSPATH')) { exit; }

function winduca_thiet_lap_mac_dinh() {
    $logo = 'https://gertio.com/wp-content/uploads/2026/12/GERTIO-ngang-am-ban.png';
    return array(
        'color_primary'          => '#2b2b2d',
        'color_secondary'        => '#bfa678',
        'color_success'          => '#0a7a3d',
        'type_headings'          => array('font-family' => 'Montserrat', 'variant' => '600'),
        'type_texts'             => array('font-family' => 'Be Vietnam Pro', 'variant' => 'regular'),
        'type_nav'               => array('font-family' => 'Be Vietnam Pro', 'variant' => '600'),
        'type_alt'               => array('font-family' => 'Montserrat'),
        'site_logo'              => $logo,
        'logo_width'             => '180',
        'header_height'          => '90',
        'header_height_sticky'   => '64',
        'header_color'           => 'dark',
        'header_bg'              => '#2b2b2d',
        'header_width'           => 'container',
        'header_elements_left'   => array('html'),
        'topbar_left'            => '<a class="wd-nut-tron" href="tel:0947686668" aria-label="Gọi hotline 0947 686 668"><i class="icon-phone"></i></a><a class="wd-nut-tron" href="mailto:info@gertio.com" aria-label="Gửi email"><i class="icon-envelop"></i></a>',
        'header_elements_right'  => array('nav'),
        'topbar_show'            => '0',
        'mobile_sidebar'         => array('nav'),
        'footer_1'               => '0',
        'footer_2'               => '0',
        'footer_bottom_text'     => 'light',
        'footer_left_text'       => '© ' . date('Y') . ' GERTIO. Cửa nhôm kiến trúc cao cấp.',
        'html_custom_css'        => '',
    );
}

function winduca_ap_dung_thiet_lap() {
    foreach (winduca_thiet_lap_mac_dinh() as $k => $v) {
        set_theme_mod($k, $v);
    }
}
