// Display checkin time

const GET_CHECKIN_API_URL = '/api/resource/employee_checkin'

const checkin_display = root_element.querySelector('#checkin-display');

async function update_checkin_display() {
    // const checkin_time = new Date();
    // checkin_display.textContent = checkin_time.toLocaleString();
    const res = await fetch(`${GET_CHECKIN_API_URL}`, {
        method: 'get',
        headers: {
            "X-Frappe-CSRF-Token": frappe.csrf_token
        }
    })
    console.log(res)
    checkin_display.textContent = 'None'
}


// Display checkout time

const checkout_display = root_element.querySelector('#checkout-display');

async function update_checkout_display() {
    // const checkout_time = new Date();
    // checkout_display.textContent = checkout_time.toLocaleString();
    checkout_display.textContent = 'None'
}


// Button

const ADD_LOG_API_URL = '/api/method/hrms.hr.doctype.employee_checkin.employee_checkin.add_log_based_on_employee_field'

const add_log_button = root_element.querySelector('#add-log-button');

function add_log() {
    const now = new Date()
    const now_timestamp = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}.000000`
    const add_log_params = new URLSearchParams({
        timestamp: now_timestamp,
        employee_fieldname: 'user_id',
        employee_field_value: frappe.session.user
    })
    return fetch(`${ADD_LOG_API_URL}?${add_log_params}`, {
        method: 'post',
        headers: {
            "X-Frappe-CSRF-Token": frappe.csrf_token
        }
    })
}

// Main

function main() {
    update_checkin_display()
    update_checkout_display()
    add_log_button.addEventListener('click', () => {
        add_log().then(async () => {
            await frappe.show_alert({message: 'Add checkin log success', indicator: 'green'})
            update_checkin_display()
            update_checkout_display()
        })
    });
}

main()