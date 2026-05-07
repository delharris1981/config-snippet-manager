<?php
/**
 * Plugin Name: Config Snippet Manager
 * Plugin URI:  https://rootaccessonly.uk
 * Description: Syntax-highlighted config snippets with copy, download, collapse, and toggle features.
 * Version:     1.0.3
 * Author:      rootaccessonly.uk
 * License:     GPL-2.0-or-later
 * Text Domain: config-snippet-manager
 * Requires at least: 6.9
 * Requires PHP:      8.3
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'CSM_VERSION', '1.0.3' );
define( 'CSM_DIR', plugin_dir_path( __FILE__ ) );
define( 'CSM_URL', plugin_dir_url( __FILE__ ) );

require_once CSM_DIR . 'includes/Block.php';

add_action( 'init', [ 'CSM_Block', 'register' ] );
