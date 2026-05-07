( function () {
    'use strict';

    var LINUX   = [ '/etc/', '/usr/', '/var/', '/home/', '/opt/', '/srv/' ];
    var WINDOWS = [ 'C:\\etc\\', 'C:\\usr\\', 'C:\\var\\', 'C:\\Users\\', 'C:\\opt\\', 'C:\\srv\\' ];

    document.addEventListener( 'DOMContentLoaded', function () {
        if ( window.Prism ) {
            window.Prism.highlightAll();
        }
        document.querySelectorAll( '.csm-block' ).forEach( initBlock );
    } );

    function initBlock( block ) {
        var collapseHeight = parseInt( block.dataset.collapseHeight, 10 ) || 15;
        var filename       = block.dataset.filename || 'snippet.txt';
        var wrapper        = block.querySelector( '.csm-code-wrapper' );
        var codeEl         = block.querySelector( 'code' );
        var expandBtn      = block.querySelector( '.csm-expand-btn' );
        var copyBtn        = block.querySelector( '.csm-copy-btn' );
        var downloadBtn    = block.querySelector( '.csm-download-btn' );
        var commentsBtn    = block.querySelector( '.csm-comments-btn' );
        var osBtn          = block.querySelector( '.csm-os-btn' );

        // Capture raw text after Prism has highlighted (textContent strips HTML tags)
        var originalCode = codeEl ? codeEl.textContent : '';
        var state        = { isWindows: false };

        initCollapse( wrapper, codeEl, expandBtn, collapseHeight );
        initCopy( copyBtn, codeEl );
        initDownload( downloadBtn, codeEl, filename );
        initComments( commentsBtn, codeEl, originalCode, state );
        initOsToggle( osBtn, codeEl, state );
    }

    function initCollapse( wrapper, codeEl, expandBtn, collapseHeight ) {
        if ( ! wrapper || ! expandBtn || ! codeEl ) { return; }

        var lineHeight  = parseFloat( window.getComputedStyle( codeEl ).lineHeight ) || 26;
        var collapsedPx = ( collapseHeight * lineHeight ) + 32;

        wrapper.style.setProperty( '--csm-max-height', collapsedPx + 'px' );
        wrapper.style.maxHeight = wrapper.classList.contains( 'is-collapsed' )
            ? collapsedPx + 'px'
            : wrapper.scrollHeight + 'px';

        expandBtn.addEventListener( 'click', function () {
            var isCollapsed = wrapper.classList.toggle( 'is-collapsed' );
            wrapper.style.maxHeight = isCollapsed
                ? collapsedPx + 'px'
                : wrapper.scrollHeight + 'px';
            expandBtn.textContent = isCollapsed ? 'Show more \u25bc' : 'Show less \u25b2';
        } );
    }

    function initCopy( copyBtn, codeEl ) {
        if ( ! copyBtn ) { return; }
        if ( ! navigator.clipboard ) { copyBtn.hidden = true; return; }

        copyBtn.addEventListener( 'click', function () {
            navigator.clipboard.writeText( codeEl.textContent ).then( function () {
                copyBtn.textContent = 'Copied \u2713';
                setTimeout( function () { copyBtn.textContent = 'Copy'; }, 2000 );
            } );
        } );
    }

    function initDownload( downloadBtn, codeEl, filename ) {
        if ( ! downloadBtn ) { return; }

        downloadBtn.addEventListener( 'click', function () {
            var blob = new Blob( [ codeEl.textContent ], { type: 'text/plain' } );
            var url  = URL.createObjectURL( blob );
            var a    = document.createElement( 'a' );
            a.href     = url;
            a.download = filename;
            a.click();
            setTimeout( function () { URL.revokeObjectURL( url ); }, 100 );
        } );
    }

    function initComments( commentsBtn, codeEl, originalCode, state ) {
        if ( ! commentsBtn || ! codeEl ) { return; }
        var commentsHidden = false;

        commentsBtn.addEventListener( 'click', function () {
            commentsHidden = ! commentsHidden;

            if ( commentsHidden ) {
                codeEl.textContent = originalCode
                    .split( '\n' )
                    .filter( function ( line ) { return ! /^\s*[#;]/.test( line ); } )
                    .join( '\n' );
            } else {
                codeEl.textContent = originalCode;
                if ( state.isWindows ) {
                    replaceTextNodes( codeEl, LINUX, WINDOWS );
                }
            }

            if ( window.Prism ) { window.Prism.highlightElement( codeEl ); }
            commentsBtn.textContent = commentsHidden ? 'Show comments' : 'Hide comments';
        } );
    }

    function initOsToggle( osBtn, codeEl, state ) {
        if ( ! osBtn || ! codeEl ) { return; }

        var label = osBtn.querySelector( '.csm-os-label' );

        osBtn.addEventListener( 'click', function () {
            state.isWindows = ! state.isWindows;
            replaceTextNodes( codeEl, state.isWindows ? LINUX : WINDOWS, state.isWindows ? WINDOWS : LINUX );
            if ( label ) { label.textContent = state.isWindows ? 'Windows' : 'Linux'; }
        } );
    }

    function replaceTextNodes( el, fromArr, toArr ) {
        var walker = document.createTreeWalker( el, NodeFilter.SHOW_TEXT );
        var nodes  = [];
        var node;
        while ( ( node = walker.nextNode() ) ) { nodes.push( node ); }
        nodes.forEach( function ( n ) {
            var v = n.nodeValue;
            fromArr.forEach( function ( from, i ) { v = v.split( from ).join( toArr[ i ] ); } );
            n.nodeValue = v;
        } );
    }

} )();
