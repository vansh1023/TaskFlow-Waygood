from datetime import datetime

async def process_task(task):
    """Process task based on operation type"""
    input_text = task['input']
    operation = task['operation']
    
    try:
        if operation == 'uppercase':
            result = input_text.upper()
        elif operation == 'lowercase':
            result = input_text.lower()
        elif operation == 'reverse':
            result = input_text[::-1]
        elif operation == 'wordcount':
            words = input_text.split()
            result = str(len(words))
        else:
            raise ValueError(f'Unknown operation: {operation}')
        
        return result
        
    except Exception as e:
        raise Exception(f'Processing error: {str(e)}')

