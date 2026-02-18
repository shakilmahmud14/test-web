(function($) {
	$(document).ready(function() {	

		
    // Custom checkbox click (input + label)
   $('.single-checkbox input').on('change', function() {
        var customBox = $(this).siblings('.custom-checkbox');

        if ($(this).is(':checked')) {
            customBox.addClass('active');
        } else {
            customBox.removeClass('active');
        }
    });

		
	});
})(jQuery);



$(document).ready(function(){

    $('.nav-actions button').on('click', function(e){
        e.preventDefault();

        var target = $(this).data('tab');
        if(!target) return;

        var currentBlock = $('.step-card.active');
        var nextBlock = $('#' + target);

        if(currentBlock.attr('id') === target) return;

        currentBlock.fadeOut(300, function(){
            currentBlock.removeClass('active');

            nextBlock.fadeIn(300).addClass('active');
        });

    });

});


// accordion function 
$(document).ready(function () {

    $('.details-accordion-item:first')
        .addClass('active')
        .find('.accordion-content')
        .show();

    $('.accordion-header').on('click', function () {

        var parentItem = $(this).closest('.details-accordion-item');
        var content = parentItem.find('.accordion-content');

        parentItem.toggleClass('active');
        content.stop(true, true).slideToggle(300);

    });

});

