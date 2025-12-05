run:
	docker run --rm --name xmas-countdown -v $(PWD)/src:/usr/share/nginx/html:ro -p 80:80 -d nginx:1.29.3-alpine
	open http://localhost

stop:
	docker stop xmas-countdown