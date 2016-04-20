'use strict';

var request = require('request');

var token = '';

request.post({
	url: 'https://api.vk.com/method/messages.getLongPollServer',
	form: {
		access_token: token,
		v: '5.50'
	},
	callback: function (err, res, body) {
		var serverData = JSON.parse(body).response;
		var ts = serverData.ts;
		var interval = 2000;
		setInterval(function () {
			var serverUrl = `http://${serverData.server}?act=a_check&key=${serverData.key}&ts=${ts}`;
			request(serverUrl, function (err, res, body) {
				var messageData = JSON.parse(body);
				ts = messageData.ts;
				messageData.updates.map(message => {
					if (message[0] === 4 && message[3] >= 2000000000 ) {
						console.log(message[6]);
					}
				});
			});
		}, interval);
		console.log(serverData);
	}
});

