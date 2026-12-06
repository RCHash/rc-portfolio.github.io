function create_pie_chart(hdec, secbg) {
    //enable easypiechart
    $('.chart').easyPieChart({
        easing: 'easeInOut',
        barColor: hdec,
        trackColor: secbg,
        scaleColor: secbg,
        lineWidth: 6,
        size: 152,
        onStep: function(from, to, percent) {
            // get the percentage text value
            $(this.el).find('.percent').text(Math.round(percent));
        }
    });
}

function initialize_carousel(carousel, forward, sec) {
    carousel.owlCarousel({
        loop:true,
        items: 4,
        autoplay: true,
        autoplayTimeout: 4000,
        loop: true,
        center: sec,
        smartSpeed: 2000,
        rtl: forward, // loop direction
        responsiveRefreshRate:10,
        checkVisible: true,
        // mouseDrag: false,
        // touchDrag: false,
        // margin:10,
        // nav:true,
        // change the visible items based on screen size
        responsive:{
            0:{
                items:1
            },
            480:{
                items:2
            },
            // 768:{
            //     items:3
            // },
            938:{
                items:3
            },
            // 938:{
            //     items:4
            // },
            1200:{
                items:4
            }
        }
    });
}

// populate the secondary carousel
function populate_sec_carousel(secsk_data) {
    // get the carousel element
    const carousel2 = $(".owl2");
    const carousel3 = $(".owl3");
    // get the first skill as a template
    const sec_skill_template = carousel2.find(".tech-skill").first();
    // if there is such a template
    if (sec_skill_template.length) {
        // destroy the carousel
        // carousel.trigger("destroy.owl.carousel");
        carousel2.empty();
        carousel3.empty();
        // for every skill data entry
        Object.entries(secsk_data).forEach(([key, value]) => {
            // create a new skill based on the template
            const skill = sec_skill_template.clone();
            // if the skill is a tech skill
            if (value[1]==='tech') {
                // update the cloned skill's parameters
                skill.find(".skill-name").first().text(key);
                skill.find(".skill-img").first().prop("src","img/icons/"+value[0]);
                skill.find(".skill-img").first().attr("alt",value[2]);
                // append the skill to the carousel
                carousel2.append(skill);
            } else if(value[1]==='tool') {
                // update the cloned skill's parameters
                skill.find(".skill-name").first().text(key);
                skill.find(".skill-img").first().prop("src","img/icons/"+value[0]);
                skill.find(".skill-img").first().attr("alt",value[2]);
                // append the skill to the carousel
                carousel3.append(skill);
            }
        });
        // initialize after adding the new items
        initialize_carousel(carousel2, true, true);
        initialize_carousel(carousel3, false, true);
    }
}

function filter() {
    $("#filters a").click(function() {
        // remove the current class from the current item on the list
        $("#filters .current").removeClass("current");
        // add the current class to the clicked item
        $(this).addClass("current");
        // get the data filter info from the clicked item's attribute
        var selector=$(this).attr("data-filter");
        // activate isotope for the items class
        $(".items").isotope({
            // filter for the selected filter
            filter: selector,
            animationOptions: {
                duration: 1500,
                easing: 'linear',
                queue: false
            }
        });
        // removed as a consequence of the solution for issue #1
        // // for every item to be filtered
        // $(".items").find(".project").each(function() {
        //     // check whether it has the selected class or whether the selector is *
        //     if ($(this).hasClass(selector.slice(1)) || selector==="*") {
        //         // remove the hidden-item class
        //         $(this).removeClass("hidden-item");
        //     } else {
        //         // add the hidden-item class
        //         $(this).addClass("hidden-item");
        //     }
        // });
        // return false to stop the clicked element from doing anything else
        return false;
    });
}

// upon the loading process of the window
$(window).on("load", function() {
    // this code was removed to fix the issue #1
    // MISSING: FIX IMAGE OVERLAPPING
    // // this code aims to prevent image overlapping, a bug that happens when loading the images on the portfolio section when the images load for the first time (when there's no cache)
    // // activate isotope for the items class
    // $(".items").isotope({
    //     // filter for all
    //     filter: '*',
    //     animationOptions: {
    //         duration: 1500,
    //         easing: 'linear',
    //         queue: false
    //     }
    // });

    // Missing Future Feature: populate the testimonials section

    // load and populate the data
    function load_and_populate() {
        var skill_data={};
        $.getJSON("data/data.json")
            .done(function(data) {
                // get the skills
                skill_data= data['data-percent'] ?? {};
                populate_carousel(skill_data);
                // get the secondary skill data
                secsk_data= data['sec_skills'] ?? {};
                populate_sec_carousel(secsk_data);
                // get the portfolio entries
                portfolio_data=data['portfolio'] ?? {};
                populate_portfolio(portfolio_data);
            })
            .fail(function() {
                console.error("Couldn't load the data.");
            });
        }
    
    // populate the portfolio section
    function populate_portfolio(portfolio_data) {
        // if the portfolio dictionary isn't empty
        if (Object.keys(portfolio_data).length>0){
            // get the items element
            const items = $(".items");
            // get the first item as a template
            const item_template = items.find(".project").first();
            // if there is such a template
            if (item_template.length) {
                // for each pre-existing project
                $('.items').find('.project').each(function() {
                    // destroy the project items inside the items list
                    $(this).remove();
                })
                // for each item in the portfolio dictionary
                Object.entries(portfolio_data).forEach(([key, value]) => {
                    // create a new skill based on the template
                    const item = item_template.clone();
                    // split the class string
                    const item_classes=value[0].split(" ");
                    // if there are any classes
                    if (item_classes.length) {
                        // for each item
                        item_classes.forEach(function(item_class) {
                            // add them to the item
                            item.addClass(item_class);
                        });
                    }
                    // update the cloned project's parameters
                    item.find("img").first().attr("src","img/portfolio/thumbnails/"+value[3])
                    item.find(".project-link").first().attr("href",value[1]);
                    item.find(".icons a").first().attr("href", "img/portfolio/"+value[2]);
                    item.find(".icons a").first().attr("data-caption","<b>"+key+"</b>: "+value[4]);
                    // append the project to the list
                    $('.items').append(item);
                });
            }
        } else {
            console.error("Portfolio data is empty.");
        }
    }

    // populate the primary carousel
    function populate_carousel(skill_data) {
        // if the skills dictionary isn't empty
        if (Object.keys(skill_data).length>0){
            // get the carousel element
            const carousel = $(".owl1");
            // get the first skill as a template
            const skill_template = carousel.find(".skill").first();
            // if there is such a template
            if (skill_template.length) {
                // destroy the carousel
                // carousel.trigger("destroy.owl.carousel");
                carousel.empty();

                // for every skill data entry
                Object.entries(skill_data).forEach(([key, value]) => {
                    // create a new skill based on the template
                    const skill = skill_template.clone();
                    // update the cloned skill's parameters
                    skill.find("h3, h4, .skill-name").first().text(key);
                    skill.find(".chart").attr("data-percent", value[0]);
                    skill.find(".percent").text(value[0]);
                    skill.find(".skill-desc").text(value[1]);
                    skill.find(".skill-img").attr("src", "img/icons/"+value[2]);
                    skill.find(".skill-img").attr("alt",value[3]);
                    // append the skill to the chart
                    carousel.append(skill);
                });

                // initialize after adding the new items
                initialize_carousel(carousel, false, false);
            }
            // get the chart element
            $('.chart').each(function() {
                // clone the current element
                const cur_chart = $(this).clone();
                // remove it
                cur_chart.find('canvas').remove();
                // create it anew
                $(this).replaceWith(cur_chart);
            });
        } else {
            console.error("Skills data is empty.");
        }
    }
    // populate the data
    load_and_populate();
});

// when the page is ready
$(document).ready(function() {

    // fetch the color pallet
    const stable=$("html").css("--stable").trim();
    const main_background=$("html").css("--main_background").trim();
    const main_foreground=$("html").css("--main_foreground").trim();
    const secondary_background=$("html").css("--secondary_background").trim();
    const secondary_foreground=$("html").css("--secondary_foreground").trim();
    const hover_decoration = $("html").css("--hover_decoration").trim();
    const secondary_decoration=$("html").css("--secondary_decoration").trim();
    
    // fetch the dark mode color pallet
    const dm_main_background=$("html").css("--dm_main_background").trim();
    const dm_main_foreground=$("html").css("--dm_main_foreground").trim();
    const dm_secondary_background=$("html").css("--dm_secondary_background").trim();
    const dm_secondary_foreground=$("html").css("--dm_secondary_foreground").trim();
    const dm_hover_decoration = $("html").css("--dm_hover_decoration").trim();
    const dm_secondary_decoration=$("html").css("--dm_secondary_decoration").trim();

    // make the loader fade out
    $('.loader .inner').fadeOut(500);
    $('.loader').fadeOut(750);

    // enable Superslides using the element with ID of 'slides'
    $('#slides').superslides({
        animation: 'fade',
        play: 6000,
        pagination: false
    });

    // get the superslides element
    const slides = $('#slides');
    // get the total number of slides
    const total_slides = slides.find('.slides-container > *').length;
    // assign the initial value to the slides counter
    $('#slide-counter').text("1 / "+ total_slides);

    // upon changing the slide
    slides.on('animated.slides', function () {
        // get the current slide number
        const current_slide_number = slides.superslides('current') + 1; // index starts at 0
        // update the slide counter
        $('#slide-counter').text(`${current_slide_number} / ${total_slides}`);
    });

    // enable Typed JS for the element with class 'sub-typed'
    var sub_typed=new Typed('.sub-typed', {
        // set the strings and a timer of 1.5 seconds to wait after typing before moving on to the next string
        strings: ['Certified Project Manager (PMP&#174;).^1500','Computer Science Undergraduate.^1500','Mechanical Engineer.^1500','Master in Business Administration.^1500'],
        typeSpeed: 70,
        loop: true,
        startDelay: 2000,
        showCursor: false
    });
    
    // enable Typed JS for the element with class 'main-typed'
    var main_typed=new Typed('.main-typed', {
        strings: ['RICARDO CAVANHA'],
        typeSpeed: 70,
        loop: false,
        startDelay: 500,
        showCursor: false
    });

    // get the top position of the skills section
    var skills_top_offset=$(".skills-section").offset().top;
    // get the top position of the stats section
    var stats_top_offset=$(".stats-section").offset().top;
    // make a flag for the countup process
    var countup_finished=false;

    // set the basic colors to pass to the pie charts
    var hover_dec=hover_decoration;
    var sec_background=secondary_background;

    // based on the check property of the dark mode switch
    $("#dm_checkbox").click(function() {
        if ($(this).prop("checked")) {
            // change the colors to dark mode
            $("html").css("--main_background",dm_main_background);
            $("html").css("--main_foreground",dm_main_foreground);
            $("html").css("--secondary_background",dm_secondary_background);
            $("html").css("--secondary_foreground",dm_secondary_foreground);
            $("html").css("--hover_decoration",dm_hover_decoration);
            $("html").css("--secondary_decoration",dm_secondary_decoration);
            // update the colors to pass to the pie charts
            hover_dec=dm_hover_decoration;
            sec_background=dm_secondary_decoration;
            // update the skill icons
            $(".skill-img").each(function() {
                if ($(this).prop("src")!=="") {
                    // change the icon path to light mode
                    $(this).prop("src",$(this).prop("src").replace("lm_","dm_"));
                }
            });
        } else {
            // change the colors to light mode
            $("html").css("--main_background",main_background);
            $("html").css("--main_foreground",main_foreground);
            $("html").css("--secondary_background",secondary_background);
            $("html").css("--secondary_foreground",secondary_foreground);
            $("html").css("--hover_decoration",hover_decoration);
            $("html").css("--secondary_decoration",secondary_decoration);
            // update the colors to pass to the pie charts
            hover_dec=hover_decoration;
            sec_background=secondary_background;
            // update the skill icons
            $(".skill-img").each(function() {
                if ($(this).prop("src")!=="") {
                    // change the icon path to light mode
                    $(this).prop("src",$(this).prop("src").replace("dm_","lm_"));
                }
            });
        }
        // update the pie charts
        $('.chart').each(function() {
            const chart = $(this).data('easyPieChart');
            // if the user hasn't scrolled to the skills section yet
            if (!chart) {
                // skip it
                return;
            }
            // clone the current element
            const cur_chart = $(this).clone();
            // remove it
            cur_chart.find('canvas').remove();
            // create it anew
            $(this).replaceWith(cur_chart);
            // create a pie chart
            create_pie_chart(hover_dec, sec_background);
        });
    });

    //upon the window scrolling
    $(window).scroll(function() {
        // if the window position is scrolling through the skills section
        if(window.pageYOffset>skills_top_offset-$(window).height()+250) {
            // create a pie chart
            create_pie_chart(hover_dec, sec_background);
        }

        // if the window position is scrolling through the stats section
        if(!countup_finished && window.pageYOffset>stats_top_offset-$(window).height()+350) {
            // for each element with the counter class
            $(".counter").each(function() {
                // get the element
                var element=$(this);
                // parse its text into an integer
                var end_value=parseInt(element.text());
                // count it up
                element.countup(end_value);
            });
            // reset the flag so that the numbers don't get stuck at zero
            countup_finished=true;
        }
        // if the window position is scrolling above the stats section
        if(countup_finished && window.pageYOffset<stats_top_offset-$(window).height()) {
            // reset the flag so that the number animation can happen again
            countup_finished=false;
        }
    });

    // activate fancybox
    $(function () {
        $('[data-fancybox="gallery"]').fancybox();
    });

    // make the filters work based on clicking an anchor tag from within the filters ID element
    filter()

    // upon clicking on a navigation item
    $("#navigation li a").click(function(e) {
        // prevent the default behavior of the link
        e.preventDefault();
        // get the target of the link
        var target_element=$(this).attr("href");
        // get the target position
        var target_position=$(target_element).offset().top;
        // animate the movement to the target section
        $("html, body").animate({ scrollTop: target_position-50}, "slow");
    });

    // get the navigation bar element
    const nav=$("#navigation");
    // get the top position of the bar element
    const nav_top=nav.offset().top;
    //when the window is scrolled, call the sticky_navigation function
    $(window).on("scroll", sticky_navigation);
    // make the navigation bar sticky at the top
    function sticky_navigation() {
        // get the body element
        var body=$("body");
        // if the window scroll position is greater than 
        if($(window).scrollTop()>=nav_top) {
            // add the sticky navigation bar class to the body element
            body.addClass("fixedNav");
            // add a padding to the top of the body to account for the change in the document's perceived height when the navigation bar becomes sticky
            body.css("padding-top", nav.outerHeight()+"px");
        }else{
            // remove the sticky navigation bar class to the body element
            body.removeClass("fixedNav");
            // remove the padding of the top of the body to account for the change in the document's perceived height when the navigation bar is no longer sticky
            body.css("padding-top", 0);
        }
    }
    
});