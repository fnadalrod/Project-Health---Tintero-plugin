.PHONY: test package clean

test:
	node --test test/*.test.js

package: test
	rm -f plugin.zip
	zip -j plugin.zip plugin.json plugin.js plugin.css icon.svg

clean:
	rm -f plugin.zip
