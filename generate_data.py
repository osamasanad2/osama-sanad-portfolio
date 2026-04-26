import os
import json

def generate_portfolio_data():
    base_dir = '.'
    target_dirs = ['decor', 'facad', 'graphic', 'plan', 'uiux', 'villa']
    portfolio_data = []
    
    for category in target_dirs:
        dir_path = os.path.join(base_dir, category)
        if os.path.isdir(dir_path):
            files = sorted(os.listdir(dir_path))
            for file in files:
                file_path = os.path.join(category, file)
                if os.path.isfile(os.path.join(base_dir, file_path)):
                    ext = os.path.splitext(file)[1].lower()
                    type = 'image'
                    if ext in ['.mp4', '.webm', '.ogg', '.mov']:
                        type = 'video'
                    elif ext in ['.pdf']:
                        type = 'document'
                    elif ext not in ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp']:
                        continue # skip unknown formats

                    portfolio_data.append({
                        'id': f"{category}-{file}",
                        'category': category,
                        'path': file_path,
                        'name': file,
                        'type': type
                    })
    
    with open('data.js', 'w', encoding='utf-8') as f:
        f.write("const portfolioData = ")
        json.dump(portfolio_data, f, ensure_ascii=False, indent=4)
        f.write(";\n")

if __name__ == '__main__':
    generate_portfolio_data()
    print("Generated data.js successfully.")
