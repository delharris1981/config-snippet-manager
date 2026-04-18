<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class CSM_Block {
    public static function register(): void {
        register_block_type( plugin_dir_path( __DIR__ ) . 'block.json' );
    }
}
