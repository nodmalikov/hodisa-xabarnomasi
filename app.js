'use strict'
window.addEventListener('DOMContentLoaded', () => {
	const eventList = document.querySelector('.event-list'),
		eventName = document.querySelector('#eventName'),
		eventTime = document.querySelector('#eventTime'),
		form = document.querySelector('#form'),
		alertForm = document.querySelector('#successAlert')

	let events = [],
		eventTitle,
		eventDate,
		eventId = 0

	// form
	form.addEventListener('submit', callback)

	// getUserEvent
	function getUserEvent() {
		eventTitle = eventName.value
		eventDate = new Date(eventTime.value).toLocaleString('uz-UZ', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})

		const eventObj = {
			title: eventTitle,
			date: eventDate,
			id: ++eventId,
		}

		events.push(eventObj)
	}

	// callback
	function callback(e) {
		e.preventDefault()
		getUserEvent()

		// alert
		alertForm.classList.remove('d-none')

		setTimeout(() => {
			alertForm.classList.add('d-none')
		}, 3000)

		const item = events[events.length - 1]
		const eventItem = document.createElement('div')
		eventItem.classList.add('event-wrapper')
		eventItem.innerHTML = `
		<div class="event-item">${item.title} / ${item.date}</div>
		<button class="delete-btn">🗑️</button>
		`
		eventItem.dataset.id = item.id
		eventList.appendChild(eventItem)

		const deleteBtn = eventItem.querySelector('.delete-btn')
		deleteBtn.addEventListener('click', () => {
			const idToDelete = +eventItem.dataset.id
			events = events.filter(ev => ev.id !== idToDelete)
			eventItem.remove()
		})

		form.reset()
	}
})
