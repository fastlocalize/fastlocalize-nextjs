# Contributing to @fastlocalize/nextjs

Thank you for your interest in contributing! We welcome contributions from everyone.

## Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/fastlocalize.git
   cd fastlocalize/plugin/nextjs
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development

### Building the Project

```bash
npm run build
```

### Development Mode

Watch for changes and rebuild automatically:

```bash
npm run dev
```

### Testing

Run type checking:

```bash
npm run lint
```

### Code Style

- Use TypeScript for all new code
- Follow existing code style and conventions
- Add JSDoc comments for public APIs
- Ensure TypeScript compilation passes without errors

## Making Changes

1. **Small changes**: Feel free to open a PR directly
2. **Large changes**: Please open an issue first to discuss the approach

### Commit Guidelines

We follow conventional commits:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add support for custom message loaders
fix: resolve middleware routing issue
docs: update API reference for new hooks
```

## Submitting Changes

1. Ensure your code builds without errors:
   ```bash
   npm run build
   ```

2. Update documentation if needed:
   - Update README.md for new features
   - Update CHANGELOG.md
   - Add JSDoc comments for new APIs

3. Create a pull request with:
   - Clear description of changes
   - Reference to related issues
   - Screenshots if applicable

## Release Process

Releases are automated through GitHub Actions:

1. **Alpha releases**: Automatically published from `develop` branch
2. **Stable releases**: Created by pushing git tags (e.g., `v0.1.0`)

### Creating a Release

1. Update version in `package.json`:
   ```bash
   npm version patch  # or minor, major
   ```

2. Update CHANGELOG.md with the new version

3. Push changes and tags:
   ```bash
   git push origin main --tags
   ```

4. GitHub Actions will automatically:
   - Build the package
   - Run tests
   - Create GitHub release
   - Publish to NPM

## Issue Guidelines

### Bug Reports

Please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment information (Node.js, Next.js versions)
- Configuration files (without sensitive data)
- Console logs/error messages

### Feature Requests

Please include:
- Clear description of the proposed feature
- Use case and benefits
- Possible implementation approach
- Examples of how it would be used

## Code of Conduct

Please be respectful and constructive in all interactions. We want to maintain a welcoming environment for all contributors.

## Questions?

If you have questions about contributing, please:
1. Check existing issues and discussions
2. Open a new issue with the "question" label
3. Contact us at support@fastlocalize.com

Thank you for contributing! 🎉