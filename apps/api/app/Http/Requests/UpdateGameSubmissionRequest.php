<?php

namespace App\Http\Requests;

/** Same rules as creating a submission; slug uniqueness ignores itself. */
class UpdateGameSubmissionRequest extends StoreGameSubmissionRequest
{
}
