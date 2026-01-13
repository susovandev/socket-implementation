import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
const App = () => {
	const [message, setMessage] = useState('');
	const [notificationMessages, setNotificationMessages] = useState([]);

	const socket = useMemo(() => io('http://localhost:5000'), []);

	const handleSubmit = (e) => {
		e.preventDefault();
		socket.emit('notification:sent', message);
		setMessage('');
	};

	socket.on('notification:received', (data) => {
		console.log(`NEW NOTIFICATION EMITTED FROM THE BACKEND: ${data}`);
		setNotificationMessages((prevMessages) => [...prevMessages, data]);
	});

	useEffect(() => {
		socket.on('connect', () => {
			console.log('Connected to server');
		});

		socket.on('welcome', (data) => {
			console.log(data.message);
			console.log(data.socketId);
		});

		socket.on('user:connected', (data) => {
			console.log(data.message);
		});

		return () => {
			socket.disconnect();
		};
	}, []);

	return (
		<div>
			<h1>Sent Notification</h1>
			<div>
				<form onSubmit={handleSubmit}>
					<div>
						<label htmlFor='message'>Enter your message</label>
						<input
							type='text'
							name='message'
							id='message'
							value={message}
							onChange={(e) => setMessage(e.target.value)}
						/>
					</div>
					<div>
						<button type='submit'>Send</button>
					</div>
				</form>
			</div>
			<div>
				{notificationMessages &&
					notificationMessages.map((message, index) => (
						<p key={index}>{message}</p>
					))}
			</div>
		</div>
	);
};
export default App;

