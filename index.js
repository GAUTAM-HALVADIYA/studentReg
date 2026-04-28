$(function () {
    const locationData = [
        {
            id: "Maharashtra",
            city: ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik"],
        },
        {
            id: "Karnataka",
            city: ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi"],
        },
        {
            id: "Gujarat",
            city: [
                "Ahmedabad",
                "Surat",
                "Vadodara",
                "Rajkot",
                "Bhavnagar",
                "Botad",
            ],
        },
        {
            id: "Tamil Nadu",
            city: [
                "Chennai",
                "Coimbatore",
                "Madurai",
                "Salem",
                "Tiruchirappalli",
            ],
        },
        {
            id: "Uttar Pradesh",
            city: ["Lucknow", "Kanpur", "Varanasi", "Agra", "Ghaziabad"],
        },
        {
            id: "West Bengal",
            city: ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri"],
        },
        {
            id: "Rajasthan",
            city: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner"],
        },
    ];

    async function getCountry() {
        try {
            let receive = await fetch(
                "https://restcountries.com/v3.1/all?fields=name",
            );
            let data = await receive.json();
            return data;
        } catch (error) {
            console.log(error);
        }
    }

    getCountry().then((data) => {
        console.log(data);
        let selectCountry = $("#country");

        data.forEach((element) => {
            let country = element.name.common;
            let option = $(`<option value='${country}'>${country}</option>`);
            selectCountry.append(option);
        });
        console.log(selectCountry);
        setLocationData();
    });

    function setLocationData() {
        let selectState = $("#state");
        let selectCity = $("#city");

        if(!selectState.val())
        {
            console.log("yes");
            selectState.html("")
            selectState.append(`<option value="" selected disabled>State</option>`)
            locationData.forEach((element) => {
                selectState.append(
                    $(`<option value='${element.id}'>${element.id}</option>`),
                );
                
            });
        }
        if(!selectCity.val())
        {
            
            console.log("object");
            selectCity.html("")
            selectCity.append(`<option value="" selected disabled>City</option>`)
            if(selectState.val())
                
            locationData.forEach((element) => {
                element.city.forEach((city) =>
                    selectCity.append(
                        $(`<option value='${city}'>${city}</option>`),
                    ),
                );
            });
        }

        
    }

    $("#state").on("change", function(){
        // let state = $(this).val()
        // locationData.find()
        setLocationData()
    })
    $("#city").on("change", function(){
        // let state = $(this).val()
        // locationData.find()
        setLocationData()
    })




    $("#adds").on("click", function () {
        let list = $(".course");
        let length = list.length;
        console.log(length);

        if (length < 5) {
            if (length + 1 > 2) $(".cross").removeAttr("disabled");

            $("#all-course").append(
                `<div id='${length + 1}' class="row mb-3 course">
                    <div class="col">
                        <input id="degree" class="form-control" placeholder="Degree"></input>

                    </div>
                    <div class="col">
                        <input id="institute" class="form-control" placeholder="Institute"></input>

                    </div>
                    <div class="col">
                        <input id="year" class="form-control" placeholder="Year"></input>

                    </div>
                    <div class="col">
                        <input id="percentage" class="form-control" placeholder="Percentage"></input>

                    </div>
                    <div class="col-auto">
                        <button type="button" class="btn btn-danger cross">X</button>
                    </div>
                </div>`,
            );
        }
    });

    $("#all-course").on("click", ".cross", function () {
        let parent = $(this).closest(".course");
        let length = $(".course").length;
        if (length > 2) parent.remove();
        if ($(".course").length == 2) $(".cross").attr("disabled", true);
    });

    function getStudentData() {
        let courses = [];

        $(".course").each(function (index, element) {
            courses.push({
                degree: $(this).find("#degree").val(),
                institute: $(this).find("#institute").val(),
                year: $(this).find("#year").val(),
                percentage: $(this).find("#percentage").val(),
            });
        });

        return [
            {
                name: $("#name").val(),
                email: $("#email").val(),
                phone: $("#phone").val(),
                country: $("#country").val(),
                state: $("#state").val(),
                city: $("#city").val(),
                course: courses,
            },
        ];
    }

    $("#save").on("click", function () {
        console.log(getStudentData());
        displayData();
    });

    function displayData() {
        if ($.fn.DataTable.isDataTable("#table-student")) {
            $("#table-student").DataTable().destroy();
        }
        
        let data = getStudentData();
       

        $("#table-student").DataTable({
            data,
            columns: [
                { data: "name" },
                { data: "email" },
                { data: "phone" },
                {
                    data: "course",
                    render: function (data, type, row) {
                        
                        const studentSum = data.reduce((accum, ele) => {
                            return accum + (parseInt(ele.percentage) || 0);
                        }, 0);

                        return (studentSum / data.length).toFixed(2);
                    },
                },
                {
                    data: null,
                    render: function () {
                        return `<button class="btn btn-warning fs-6">Edit</button>
                            <button class="btn btn-danger fs-6">Delete</button>`;
                    },
                },
            ],
        });
    }
});
