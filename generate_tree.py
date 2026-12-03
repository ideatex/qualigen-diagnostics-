import os

def generate_tree(startpath, exclude_dirs):
    with open('file_structure.txt', 'w', encoding='utf-8') as f:
        for root, dirs, files in os.walk(startpath):
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            level = root.replace(startpath, '').count(os.sep)
            indent = ' ' * 4 * (level)
            f.write('{}{}/\n'.format(indent, os.path.basename(root)))
            subindent = ' ' * 4 * (level + 1)
            for file in files:
                if file != 'file_structure.txt' and file != 'generate_tree.py':
                    f.write('{}{}\n'.format(subindent, file))

if __name__ == "__main__":
    exclude = {'node_modules', '.next', '.git', '.vscode', '.idea', 'dist', 'build'}
    generate_tree('.', exclude)
