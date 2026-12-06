<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class OrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'username' => 'required|string|min:3|max:125',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|min:7|max:30',
            'country' => 'required|in:belarus,russia',
            'city' => 'required|string|min:2|max:100',
            'post_code' => 'required|string|max:20',
            'address' => 'required|string|min:5|max:255',
        ];
    }
}
