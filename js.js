$(document).ready(function() {

    // استدعاء Modal بواسطة Ajax (لنموذج تسجيل الدخول)
    $('#loginModal').on('show.bs.modal', function () {
        $.ajax({
            url: '../html/login_form.html',
            success: function(response) {
                $('#loginModal .modal-content').html(response);
            }
        });
    });

    // استدعاء Modal آخر (لنموذج إنشاء الحساب)
    $('#registerModal').on('show.bs.modal', function () {
        $.ajax({
            url: '../html/register_form.html',

            success: function(response) {
                $('#registerModal .modal-content').html(response);
            }
        });
    });

    // التحقق من صحة البيانات (Validation)
    $(document).on('submit', '#login-form', function(e) {
        e.preventDefault();
        var email = $('#login-email').val();
        var password = $('#login-password').val();

        if (!email.includes('@') || password.length < 6) {
            alert('يرجى إدخال بريد إلكتروني صالح وكلمة مرور لا تقل عن 6 أحرف.');
            return false;
        }


        // إشعار Notification Toast
        showNotification('تم تسجيل الدخول بنجاح!', 'success');
        $('#loginModal').modal('hide');
    });

    // دالة لعرض الإشعار (Notification Toast)
    function showNotification(message, type) {
        var notification = `<div class="toast align-items-center text-white bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true" style="position:fixed; top:20px; right:20px; z-index:9999;">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></

button>
            </div>
        </div>`;
        $('body').append(notification);
        var toastEl = $('.toast');
        var toast = new bootstrap.Toast(toastEl);
        toast.show();
    }
}
