export default function NotFound() {
	return (
		<html>
			<body>
				<main style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.5rem' }}>
					<h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Page not found</h1>
					<p>The page you are looking for does not exist.</p>
					<a href="/" style={{ color: '#2563eb', textDecoration: 'underline' }}>Go back home</a>
				</main>
			</body>
		</html>
	);
}


