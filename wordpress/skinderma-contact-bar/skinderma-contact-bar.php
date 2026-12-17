<?php
/**
 * Plugin Name: Skinderma – kontakt a spolupráca
 * Description: Kontaktná lišta nad hlavičkou Astra a úprava medzier v katalógu.
 * Version: 1.0.0
 */
defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', static function () {
    $base = plugin_dir_url( __FILE__ );
    wp_enqueue_style( 'skd-contact', $base . 'contact.css', array(), '1.0.0' );
    wp_enqueue_style( 'skd-shop-header', $base . 'shop.css', array( 'skd-contact' ), '1.0.0' );
}, 30 );

add_action( 'astra_header_before', static function () {
    ?>
    <div class="skd-contact">
        <a href="tel:+421905108641">+421 905 108 641</a>
        <a class="skd-contact__email" href="mailto:info@skinderma.sk">info@skinderma.sk</a>
        <a class="skd-contact__partner" href="https://www.skinderma.sk/partnerstvo#ziadost">Spolupracujme <span aria-hidden="true">→</span></a>
    </div>
    <?php
} );
