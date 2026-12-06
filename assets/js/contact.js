/*
	Contact form helper.
	Submits to /api/contact and falls back to a clear status message if the API is unavailable.
*/

(function() {
	var form = document.getElementById('contact-form');

	if (!form)
		return;

	var status = document.getElementById('contact-status');

	function setStatus(message) {
		if (status)
			status.textContent = localize(message);
	}

	function localize(message) {
		if (window.RabbitLocale && window.RabbitLocale.isSimplified())
			return window.RabbitLocale.toSimplified(message);

		return message;
	}

	function fieldValue(name) {
		var field = form.elements[name];
		return field ? field.value.trim() : '';
	}

	function setSubmitting(isSubmitting) {
		var button = form.querySelector('button[type="submit"]');

		if (!button)
			return;

		button.disabled = isSubmitting;
		button.textContent = localize(isSubmitting ? '送出中' : '送出');
	}

	form.addEventListener('submit', function(event) {
		event.preventDefault();

		var name = fieldValue('name');
		var email = fieldValue('email');
		var message = fieldValue('message');
		var firstInvalid = form.querySelector(':invalid');

		if (firstInvalid) {
			firstInvalid.focus();
			setStatus('請先補齊姓名、Email 與需求訊息。');
			return;
		}

		var endpoint = form.getAttribute('action') || '/api/contact';
		var subject = (form.getAttribute('data-subject') || '新三核動力兔子村服務需求').trim();
		var payload = {
			name: name,
			email: email,
			message: message,
			subject: subject,
			company: fieldValue('company')
		};

		setSubmitting(true);
		setStatus('正在送出，請稍候。');

		fetch(endpoint, {
			body: JSON.stringify(payload),
			credentials: 'same-origin',
			headers: {
				'Content-Type': 'application/json'
			},
			method: 'POST'
		}).then(function(response) {
			if (!response.ok)
				throw new Error('contact request failed');

			return response.json();
		}).then(function(result) {
			if (!result || !result.ok)
				throw new Error('contact request rejected');

			form.reset();
			setStatus('需求已送出，村幹部會依內容回覆下一步安排。');
		}).catch(function() {
			setStatus('送出失敗，請稍後再試，或直接寄信至 contact@example.com。');
		}).finally(function() {
			setSubmitting(false);
		});
	});
})();
