// The "what and why" section on the home page. Trusted, hand-written HTML.
export const about = {
	title: 'What Is OpenVMS, and Why Use It?',
	what: 'OpenVMS is an operating system for servers, begun at Digital in 1977 and still developed today by VMS Software. It’s known for running for years without a restart. Since version 9.2 it runs on ordinary x86-64 machines, usually as a virtual machine.',
	why: [
		'<strong>You’ve inherited one.</strong> Some banks, factories and hospitals still depend on VMS systems, and somebody has to know the commands.',
		'<strong>It’s built to stay up.</strong> Machines in a cluster share disks and work, so one can go down while the others carry on.',
		'<strong>Files keep their history.</strong> Every save makes a new version, and the old one is still there until you purge it.',
		'<strong>It’s a different way of thinking.</strong> If you only know Unix, it’s a good tour of the road not taken. Dave Cutler, who led its first design, went on to lead Windows NT.'
	],
	not: [
		'<strong>You’re starting something new.</strong> <a href="https://linux.cheatsheets.boxingoctopus.io">Linux</a> has the software, the documentation and the people.',
		'<strong>You need current open-source tools.</strong> Many were never ported, and the ports that exist can be behind.',
		'<strong>You just want to try it.</strong> No need to commit: a free Community License and <a href="/qemu">a Mac</a> will do.'
	]
};
