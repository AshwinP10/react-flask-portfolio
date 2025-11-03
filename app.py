from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='reactstuff/build')
CORS(app)

# HW5 Task 1: Required Flask API endpoints

@app.route('/api/checkIn_hardware/<int:projectId>/<int:qty>')
def checkIn_hardware(projectId, qty):
    """
    Check in hardware for a project
    Input: projectId, qty (from URL parameters)
    Output: Returns the project ID and quantity to the frontend
    Frontend behavior: Displays pop-up: "<qty> hardware checked in"
    """
    return jsonify({
        'projectId': projectId,
        'qty': qty,
        'message': f'{qty} hardware checked in',
        'status': 'success'
    })

@app.route('/api/checkOut_hardware/<int:projectId>/<int:qty>')
def checkOut_hardware(projectId, qty):
    """
    Check out hardware for a project
    Input: projectId, qty (from URL parameters)
    Output: Returns project ID and quantity
    Frontend behavior: Displays pop-up: "<qty> hardware checked out"
    """
    return jsonify({
        'projectId': projectId,
        'qty': qty,
        'message': f'{qty} hardware checked out',
        'status': 'success'
    })

@app.route('/api/joinProject/<int:projectId>')
def joinProject(projectId):
    """
    Join a project
    Input: projectId (from URL parameter)
    Output: Returns project ID
    Frontend behavior: Displays pop-up: "Joined <projectId>"
    """
    return jsonify({
        'projectId': projectId,
        'message': f'Joined {projectId}',
        'status': 'success'
    })

@app.route('/api/leaveProject/<int:projectId>')
def leaveProject(projectId):
    """
    Leave a project
    Input: projectId (from URL parameter)
    Output: Returns project ID
    Frontend behavior: Displays pop-up: "Left <projectId>"
    """
    return jsonify({
        'projectId': projectId,
        'message': f'Left {projectId}',
        'status': 'success'
    })

# Serve React App
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(app.static_folder + '/' + path):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    # For development
    app.run(debug=True, port=5000)
