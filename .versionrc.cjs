module.exports = {
  types: [
    { type: 'feat', section: 'Features' },
    { type: 'fix', section: 'Bug Fixes' },
    { type: 'perf', section: 'Performance Improvements' },
    { type: 'docs', section: 'Documentation', effect: 'changelog' },
    // Older changelog presets use the boolean hidden flag.
    { type: 'refactor', section: 'Refactor', effect: 'hidden', hidden: true },
    { type: 'build', section: 'Build', effect: 'hidden', hidden: true },
    { type: 'ci', section: 'Continuous Integration',
      effect: 'hidden', hidden: true },
    { type: 'chore', section: 'Maintenance', effect: 'hidden', hidden: true },
    { type: 'style', section: 'Code Style', effect: 'hidden', hidden: true },
    { type: 'test', section: 'Tests', effect: 'hidden', hidden: true },
  ],
};
