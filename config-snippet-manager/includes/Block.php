<?php

class CSM_Block {
    public static function register(): void {
        register_block_type( CSM_DIR . 'block.json' );
    }
}
