( function ( blocks, blockEditor, components, element ) {
    var registerBlockType  = blocks.registerBlockType;
    var useBlockProps      = blockEditor.useBlockProps;
    var InspectorControls  = blockEditor.InspectorControls;
    var PanelBody          = components.PanelBody;
    var SelectControl      = components.SelectControl;
    var TextControl        = components.TextControl;
    var RangeControl       = components.RangeControl;
    var ToggleControl      = components.ToggleControl;
    var TextareaControl    = components.TextareaControl;
    var el                 = element.createElement;
    var Fragment           = element.Fragment;

    var LANGUAGE_OPTIONS = [
        { label: 'Bash / Shell', value: 'bash'      },
        { label: 'YAML',         value: 'yaml'      },
        { label: 'Nginx',        value: 'nginx'     },
        { label: 'INI',          value: 'ini'       },
        { label: 'Dockerfile',   value: 'docker'    },
        { label: 'TOML',         value: 'toml'      },
        { label: 'JSON',         value: 'json'      },
        { label: 'Plain Text',   value: 'plaintext' },
    ];

    var EXTENSION_MAP = {
        bash:      '.sh',
        yaml:      '.yml',
        nginx:     '.conf',
        ini:       '.ini',
        docker:    '.dockerfile',
        toml:      '.toml',
        json:      '.json',
        plaintext: '.txt',
    };

    function Edit( props ) {
        var attributes    = props.attributes;
        var setAttributes = props.setAttributes;
        var code          = attributes.code;
        var language      = attributes.language;
        var label         = attributes.label;
        var collapseHeight = attributes.collapseHeight;
        var showOsToggle  = attributes.showOsToggle;
        var blockProps    = useBlockProps( { className: 'csm-editor-wrapper' } );

        return el( Fragment, null,
            el( InspectorControls, null,
                el( PanelBody, { title: 'Snippet Settings', initialOpen: true },
                    el( SelectControl, {
                        label:    'Language',
                        value:    language,
                        options:  LANGUAGE_OPTIONS,
                        onChange: function ( val ) { setAttributes( { language: val } ); },
                    } ),
                    el( RangeControl, {
                        label:    'Collapse after (lines)',
                        value:    collapseHeight,
                        min:      5,
                        max:      100,
                        onChange: function ( val ) { setAttributes( { collapseHeight: val } ); },
                    } ),
                    el( ToggleControl, {
                        label:    'Show OS path switcher',
                        checked:  showOsToggle,
                        onChange: function ( val ) { setAttributes( { showOsToggle: val } ); },
                    } )
                )
            ),
            el( 'div', blockProps,
                el( TextControl, {
                    label:       'Label (optional)',
                    value:       label,
                    placeholder: 'e.g. nginx.conf',
                    onChange:    function ( val ) { setAttributes( { label: val } ); },
                } ),
                el( TextareaControl, {
                    label:    'Code snippet',
                    value:    code,
                    rows:     12,
                    style:    { fontFamily: 'JetBrains Mono, monospace', fontSize: '13px' },
                    onChange: function ( val ) { setAttributes( { code: val } ); },
                } ),
                el( 'p', { style: { color: '#8a8070', fontSize: '12px', margin: '4px 0 0' } },
                    'Language: ', el( 'strong', null, language ),
                    ' · Collapses at ', el( 'strong', null, String( collapseHeight ) ), ' lines',
                    showOsToggle ? ' · OS toggle enabled' : ''
                )
            )
        );
    }

    function Save( props ) {
        var attributes     = props.attributes;
        var code           = attributes.code;
        var language       = attributes.language;
        var label          = attributes.label;
        var collapseHeight = attributes.collapseHeight;
        var showOsToggle   = attributes.showOsToggle;
        var blockProps     = useBlockProps.save( { className: 'csm-block csm-lang-' + language } );
        var lineCount      = ( code || '' ).split( '\n' ).length;
        var needsCollapse  = lineCount > collapseHeight;
        var ext            = EXTENSION_MAP[ language ] || '.txt';
        var safeName       = ( label || 'snippet' )
            .replace( /[^a-z0-9_.-]/gi, '-' )
            .replace( /\.[a-z0-9]+$/i, '' )
            .toLowerCase()
            || 'snippet';
        var filename       = safeName + ext;

        return el( 'div',
            Object.assign( {}, blockProps, {
                'data-collapse-height': String( collapseHeight ),
                'data-show-os-toggle':  showOsToggle ? 'true' : 'false',
                'data-filename':        filename,
            } ),
            el( 'div', { className: 'csm-header' },
                el( 'div', { className: 'csm-header-left' },
                    label ? el( 'span', { className: 'csm-label' }, label ) : null,
                    el( 'span', { className: 'csm-badge' }, language )
                ),
                el( 'div', { className: 'csm-actions' },
                    showOsToggle
                        ? el( 'button', { className: 'csm-btn csm-os-btn', 'data-os': 'linux', 'aria-label': 'Toggle OS paths' },
                              el( 'span', { className: 'csm-os-label' }, 'Linux' )
                          )
                        : null,
                    el( 'button', { className: 'csm-btn csm-comments-btn' }, 'Hide comments' ),
                    el( 'button', { className: 'csm-btn csm-download-btn', 'aria-label': 'Download snippet' }, '\u2193' ),
                    el( 'button', { className: 'csm-btn csm-copy-btn' }, 'Copy' )
                )
            ),
            el( 'div', { className: 'csm-code-wrapper' + ( needsCollapse ? ' is-collapsed' : '' ), 'data-collapse-height': String( collapseHeight ) },
                el( 'pre', null,
                    el( 'code', { className: 'language-' + language }, code )
                )
            ),
            needsCollapse
                ? el( 'button', { className: 'csm-expand-btn' }, 'Show more \u25bc' )
                : null
        );
    }

    registerBlockType( 'csm/config-snippet', {
        edit: Edit,
        save: Save,
    } );

} )( window.wp.blocks, window.wp.blockEditor, window.wp.components, window.wp.element );
