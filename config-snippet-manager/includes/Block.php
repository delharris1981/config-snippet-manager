<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class CSM_Block {
    public static function register(): void {
        $block = register_block_type( plugin_dir_path( __DIR__ ) . 'block.json' );
        if ( $block && ! empty( $block->editor_script_handles ) ) {
            wp_set_script_translations( $block->editor_script_handles[0], 'config-snippet-manager' );
        }
    }
}
