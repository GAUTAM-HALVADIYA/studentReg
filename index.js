$(function () {
    localData = JSON.parse(window.localStorage.getItem("data")) || [];
    editId = null;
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
        initLocation();
    });

    function initLocation() {
        let selectState = $("#state");
        let selectCity = $("#city");

        selectState.html(`<option value="" disabled selected>State</option>`);

        selectCity.html(`<option value="" disabled selected>City</option>`);

        locationData.forEach((element) => {
            selectState.append(
                `<option value="${element.id}">${element.id}</option>`,
            );

            element.city.forEach((city) => {
                selectCity.append(`<option value="${city}">${city}</option>`);
            });
        });
    }

    $("#state").on("change", function () {
        let selectedState = $(this).val();
        let selectCity = $("#city");

        selectCity.html(`<option value="" disabled selected>City</option>`);

        let stateObj = locationData.find((item) => item.id === selectedState);

        if (stateObj) {
            stateObj.city.forEach((city) => {
                selectCity.append(`<option value="${city}">${city}</option>`);
            });
        }
    });

    $("#city").on("change", function () {
        let selectedCity = $(this).val();

        let foundState = locationData.find((state) =>
            state.city.includes(selectedCity),
        );

        if (foundState) {
            $("#state").val(foundState.id);
        }
    });

    const isEmpty = (v) => !v || v.trim() === "";
    const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const isPhone = (v) => /^[0-9]{10}$/.test(v);
    const currentYear = new Date().getFullYear();

    function setError(el, msg) {
        el.addClass("is-invalid");
        if (!el.next(".invalid-feedback").length) {
            el.after(`<div class="invalid-feedback">${msg}</div>`);
        }
    }

    function clearError(el) {
        el.removeClass("is-invalid");
        el.next(".invalid-feedback").remove();
    }

    function check(el, condition, msg) {
        if (condition) {
            setError(el, msg);
            return false;
        }
        clearError(el);
        return true;
    }

    $("#name").on("blur", function () {
        check($(this), isEmpty($(this).val()), "Required");
    });

    $("#email").on("blur", function () {
        let v = $(this).val();
        check($(this), isEmpty(v), "Required") &&
            check($(this), !isEmail(v), "Invalid email");
    });

    $("#phone").on("blur", function () {
        let v = $(this).val();
        check($(this), isEmpty(v), "Required") &&
            check($(this), !isPhone(v), "Must be 10 digits");
    });

    $("#country, #state, #city").on("blur", function () {
        check($(this), isEmpty($(this).val()), "Required");
    });

    $("#all-course").on("blur", ".degree, .institute", function () {
        check($(this), isEmpty($(this).val()), "Required");
    });

    $("#all-course").on("blur", ".year", function () {
        let v = $(this).val();
        check($(this), isEmpty(v), "Required") &&
            check($(this), v >= currentYear, "Invalid year");
    });

    function validateUniqueDegree() {
        let values = [];

        $(".degree").each(function () {
            let val = $(this).val();
            if (val && values.includes(val)) {
                setError($(this), "Must be unique");
            } else {
                values.push(val);
            }
        });
    }

    $("#all-course").on("blur", ".degree", validateUniqueDegree);

    $("#all-course").on("blur", ".percentage", function () {
        let val = $(this).val();

        check($(this), isEmpty(val), "Required");
    });

    $("#all-course").on("keyup", ".percentage", function () {
        let input = $(this);
        let val = input.val();

        input.next(".status").remove();

        if (isEmpty(val)) return;

        let num = parseInt(val) || 0;

        let msg = num >= 35 ? "Pass" : "Fail";
        let color = num >= 35 ? "text-success" : "text-danger";

        input.after(`<div class="status ${color}">${msg}</div>`);
    });

    function validateAll() {
        let ok = true;

        $("#name, #email, #phone, #country, #state, #city").blur();

        $(".degree, .institute, .year, .percentage").blur();

        $(".is-invalid").length && (ok = false);

        return ok;
    }

    $("#save").on("click", function () {
        if (!validateAll()) return;
        let data = getStudentData(editId);
        if (editId) {
            let index = localData.findIndex((item) => item.id == editId);
            localData[index] = data;
            editId = null;
        } else {
            localData.push(data);
        }

        window.localStorage.setItem("data", JSON.stringify(localData));
        console.log();
        displayData();
        resetForm()
        
    });

    function resetForm() {
       
        $("#name").val("");
        $("#email").val("");
        $("#phone").val("");
        $("#country").val("");
        $("#state").html(`<option value="" disabled selected>State</option>`);
        $("#city").html(`<option value="" disabled selected>City</option>`);

     
        $(".is-invalid").removeClass("is-invalid");
        $(".invalid-feedback").remove();

        
        $("#all-course").empty();

        for (let i = 0; i < 2; i++) {
            $("#adds").click();
        }

        $(".cross").attr("disabled", true);
        
        editId = null;
        initLocation()
    }

    $("#adds").on("click", function () {
        let list = $(".course");
        let length = list.length;
        console.log(length);

        if (length < 5) {
            if (length + 1 > 2) $(".cross").removeAttr("disabled");

            $("#all-course").append(
                `<div id='${length + 1}' class="row mb-3 course">
                    <div class="col">
                        <input id="degree" class="degree form-control" placeholder="Degree"></input>

                    </div>
                    <div class="col">
                        <input id="institute" class="institute form-control" placeholder="Institute"></input>

                    </div>
                    <div class="col">
                        <input id="year" class="year form-control" placeholder="Year"></input>

                    </div>
                    <div class="col">
                        <input id="percentage" class="percentage form-control" placeholder="Percentage"></input>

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

    function getStudentData(editId) {
        let courses = [];

        $(".course").each(function (index, element) {
            courses.push({
                degree: $(this).find(".degree").val(),
                institute: $(this).find(".institute").val(),
                year: $(this).find(".year").val(),
                percentage: $(this).find(".percentage").val(),
            });
        });

        return {
            id: editId ? editId : Date.now(),
            name: $("#name").val(),
            email: $("#email").val(),
            phone: $("#phone").val(),
            country: $("#country").val(),
            state: $("#state").val(),
            city: $("#city").val(),
            course: courses,
        };
    }

    let table;

    function displayData() {
        if ($.fn.DataTable.isDataTable("#table-student")) {
            $("#table-student").DataTable().destroy();
        }
        $("#table-student tbody").empty();
        let data = localData;

        table = $("#table-student").DataTable({
            data,
            columns: [
                {
                    className: "dt-control",
                    orderable: false,
                    data: null,
                    defaultContent: "",
                },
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
                        return `<button class="btn btn-warning fs-6 btn-edit">Edit</button>
                            <button class="btn btn-danger fs-6 btn-del">Delete</button>`;
                    },
                    searchable: false,
                    orderable: false,
                },
            ],
        });
    }

    function format(courseData) {
        let html = `<table class="table table-bordered">
            <thead>
                <tr>
                    <th>Degree</th>
                    <th>Institute</th>
                    <th>Year</th>
                    <th>Percentage</th>
                </tr>
            </thead>
            <tbody>
        `;

        courseData.forEach((c) => {
            html += `
            <tr>
                <td>${c.degree}</td>
                <td>${c.institute}</td>
                <td>${c.year}</td>
                <td>${c.percentage}</td>
            </tr>
        `;
        });

        html += `</tbody></table>`;
        return html;
    }

    $("#table-student tbody").on("click", "td.dt-control", function () {
        let tr = $(this).closest("tr");
        let row = table.row(tr);
        console.log(row.data().name);
        if (row.child.isShown()) {
            row.child.hide();
            tr.removeClass("shown");
        } else {
            row.child(format(row.data().course)).show();
            tr.addClass("shown");
        }
    });

    displayData();

    $("#table-student tbody").on("click", ".btn-del", function () {
        if (!confirm("Are you sure you want to delete this record?")) return;

        let tr = $(this).closest("tr");
        let row = table.row(tr);

        let index = localData.findIndex((data) => data.id == row.data().id);

        if (index !== -1) {
            localData.splice(index, 1);
            localStorage.setItem("data", JSON.stringify(localData));
        }

        row.remove().draw();
    });

    $("#table-student tbody").on("click", ".btn-edit", function () {
        let tr = $(this).closest("tr");
        let row = table.row(tr);

        editId = row.data().id;
        showUpForm(row.data());
    });

    function showUpForm(data) {
        resetForm()
        $("#name").val(data.name);
        $("#email").val(data.email);
        $("#phone").val(data.phone);
        $("#country").val(data.country);
        $("#state").val(data.state);
        $("#state").change();
        $("#city").val(data.city);

        let course = data.course;
        // console.log(course.length);
        let length = course.length;
        // console.log($(".course").length);

        $("#all-course").empty();

        data.course.forEach(() => {
            $("#adds").click();
        });

        $(".course").each(function (index, element) {
            $(this).find(".degree").val(course[index].degree);
            $(this).find(".institute").val(course[index].institute);
            $(this).find(".year").val(course[index].year);
            $(this).find(".percentage").val(course[index].percentage);
        });
    }
});
