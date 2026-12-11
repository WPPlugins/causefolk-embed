( function ( wp ) {
	var el = wp.element.createElement;
	var __ = wp.i18n.__;
	var TextControl = wp.components.TextControl;
	var SelectControl = wp.components.SelectControl;
	var PanelBody = wp.components.PanelBody;
	var Placeholder = wp.components.Placeholder;
	var Button = wp.components.Button;
	// Set by the plugin before this script: whether a slug is saved, and where to send people who have none.
	var state = window.causefolkEmbed || { configured: true, settingsUrl: '', signupUrl: '', connectUrl: '' };
	var InspectorControls = wp.blockEditor.InspectorControls;
	var useBlockProps = wp.blockEditor.useBlockProps;

	wp.blocks.registerBlockType( 'causefolk-embed/embed', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;

			return el(
				'div',
				useBlockProps(),
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Embed settings', 'causefolk-embed' ) },
						el( TextControl, {
							label: __( 'Opportunity ID', 'causefolk-embed' ),
							help: __( 'Optional. Leave empty to show the full list.', 'causefolk-embed' ),
							value: attributes.opportunity,
							onChange: function ( value ) {
								setAttributes( { opportunity: value } );
							},
						} ),
						el( TextControl, {
							label: __( 'Accent color', 'causefolk-embed' ),
							help: __( 'Optional, as #rrggbb.', 'causefolk-embed' ),
							value: attributes.accent,
							onChange: function ( value ) {
								setAttributes( { accent: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Language', 'causefolk-embed' ),
							help: __( 'Leave on the Language setting (Causefolk in the admin menu) unless this embed needs its own.', 'causefolk-embed' ),
							value: attributes.lang,
							options: [
								{ label: __( 'Language setting', 'causefolk-embed' ), value: '' },
								{ label: 'English', value: 'en' },
								{ label: 'Español', value: 'es' },
							],
							onChange: function ( value ) {
								setAttributes( { lang: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'First view', 'causefolk-embed' ),
							help: __( 'What visitors see first in the list of causes. They can still switch between the list and the calendar. For a single cause, it is where "All opportunities" leads.', 'causefolk-embed' ),
							value: attributes.view,
							options: [
								{ label: __( 'Same as in Causefolk', 'causefolk-embed' ), value: '' },
								{ label: __( 'List of causes', 'causefolk-embed' ), value: 'list' },
								{ label: __( 'Calendar of shifts', 'causefolk-embed' ), value: 'calendar' },
							],
							onChange: function ( value ) {
								setAttributes( { view: value } );
							},
						} )
					)
				),
				el(
					Placeholder,
					{
						icon: 'groups',
						label: __( 'Causefolk Embed', 'causefolk-embed' ),
						instructions: state.configured
							? __( 'Your causes and shift sign-up appear here on the published page.', 'causefolk-embed' )
							: __( 'This site is not connected to a Causefolk organization yet. Start a free trial, or connect the organization you already have, and the sign-up appears here on the published page.', 'causefolk-embed' ),
					},
					state.configured
						? null
						: el(
								'div',
								null,
								el(
									Button,
									{ variant: 'primary', href: state.signupUrl },
									__( 'Start your free trial', 'causefolk-embed' )
								),
								' ',
								el(
									Button,
									{ variant: 'secondary', href: state.connectUrl },
									__( 'I already have an organization', 'causefolk-embed' )
								)
						  )
				)
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp );
